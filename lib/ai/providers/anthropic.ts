import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

import type {
  AIProvider,
  EssayEvaluationInput,
  ExerciseGenerationInput,
  FeedbackGenerationInput,
  MissionGenerationInput,
  WeaknessAnalysisInput,
} from "@/lib/ai/types";
import {
  evaluatorResultSchema,
  feedbackBundleSchema,
  missionGenerationSchema,
  weaknessAnalysisSchema,
  exerciseGenerationSchema,
  type EvaluatorResult,
  type ExerciseResult,
  type FeedbackBundle,
  type MissionGenerationResult,
  type WeaknessInsightResult,
} from "@/lib/ai/schemas";
import {
  EVALUATOR_RESULT_JSON_SCHEMA,
  FEEDBACK_BUNDLE_JSON_SCHEMA,
  WEAKNESS_ANALYSIS_JSON_SCHEMA,
  EXERCISE_GENERATION_JSON_SCHEMA,
  MISSION_GENERATION_JSON_SCHEMA,
} from "@/lib/ai/json-schemas";
import { buildTaskResponsePrompt } from "@/lib/ai/prompts/task-response";
import { buildCoherencePrompt } from "@/lib/ai/prompts/coherence";
import { buildLexicalResourcePrompt } from "@/lib/ai/prompts/lexical-resource";
import { buildGrammarPrompt } from "@/lib/ai/prompts/grammar";
import { buildErrorExtractionSection } from "@/lib/ai/prompts/error-extraction";
import { buildWeaknessAnalysisPrompt } from "@/lib/ai/prompts/weakness-analysis";
import { buildExerciseGenerationPrompt } from "@/lib/ai/prompts/exercise-generation";
import { buildMissionGenerationPrompt } from "@/lib/ai/prompts/mission-generation";
import { modelFor, type AITaskName } from "@/lib/ai/model-config";
import { logAIRequest } from "@/lib/ai/logging";

/**
 * Real Anthropic-backed provider. Uses a single forced tool call as the
 * structured-output mechanism (Claude returns the tool's input as JSON that
 * matches the tool's input_schema), then validates with zod. Requires
 * ANTHROPIC_API_KEY.
 */
export class AnthropicProvider implements AIProvider {
  readonly name = "anthropic" as const;
  private client: Anthropic;

  constructor(apiKey: string) {
    this.client = new Anthropic({ apiKey });
  }

  private async callStructured<T>(
    task: AITaskName,
    prompt: string,
    jsonSchema: { name: string; schema: object },
    zodSchema: z.ZodType<T>
  ): Promise<T> {
    const model = modelFor("anthropic", task);
    const start = Date.now();
    try {
      const response = await this.client.messages.create({
        model,
        max_tokens: 2048,
        messages: [{ role: "user", content: prompt }],
        tools: [
          {
            name: jsonSchema.name,
            description: `Return the result as structured data matching this tool's schema.`,
            input_schema: jsonSchema.schema as Anthropic.Tool.InputSchema,
          },
        ],
        tool_choice: { type: "tool", name: jsonSchema.name },
      });

      const toolUse = response.content.find((block) => block.type === "tool_use");
      if (!toolUse || toolUse.type !== "tool_use") {
        throw new Error("Anthropic response did not include the expected tool call.");
      }
      const parsed = zodSchema.parse(toolUse.input);

      await logAIRequest({
        task,
        provider: "anthropic",
        model,
        latencyMs: Date.now() - start,
        status: "ok",
        promptTokens: response.usage?.input_tokens,
        completionTokens: response.usage?.output_tokens,
      });
      return parsed;
    } catch (error) {
      await logAIRequest({
        task,
        provider: "anthropic",
        model,
        latencyMs: Date.now() - start,
        status: "error",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      });
      throw error;
    }
  }

  evaluateTaskResponse(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    return this.callStructured(
      "evaluate_task_response",
      buildTaskResponsePrompt(input),
      EVALUATOR_RESULT_JSON_SCHEMA,
      evaluatorResultSchema
    );
  }

  evaluateCoherence(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    return this.callStructured(
      "evaluate_coherence",
      buildCoherencePrompt(input),
      EVALUATOR_RESULT_JSON_SCHEMA,
      evaluatorResultSchema
    );
  }

  evaluateLexicalResource(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    return this.callStructured(
      "evaluate_lexical_resource",
      buildLexicalResourcePrompt(input),
      EVALUATOR_RESULT_JSON_SCHEMA,
      evaluatorResultSchema
    );
  }

  evaluateGrammar(input: EssayEvaluationInput): Promise<EvaluatorResult> {
    return this.callStructured(
      "evaluate_grammar",
      buildGrammarPrompt(input),
      EVALUATOR_RESULT_JSON_SCHEMA,
      evaluatorResultSchema
    );
  }

  generateFeedback(input: FeedbackGenerationInput): Promise<FeedbackBundle> {
    return this.callStructured(
      "generate_feedback",
      buildErrorExtractionSection(input),
      FEEDBACK_BUNDLE_JSON_SCHEMA,
      feedbackBundleSchema
    );
  }

  async analyseUserWeaknesses(input: WeaknessAnalysisInput): Promise<WeaknessInsightResult[]> {
    const result = await this.callStructured(
      "analyse_weaknesses",
      buildWeaknessAnalysisPrompt(input),
      WEAKNESS_ANALYSIS_JSON_SCHEMA,
      weaknessAnalysisSchema
    );
    return result.insights;
  }

  async generateExercises(input: ExerciseGenerationInput): Promise<ExerciseResult[]> {
    const result = await this.callStructured(
      "generate_exercises",
      buildExerciseGenerationPrompt(input),
      EXERCISE_GENERATION_JSON_SCHEMA,
      exerciseGenerationSchema
    );
    return result.exercises;
  }

  generateMission(input: MissionGenerationInput): Promise<MissionGenerationResult> {
    return this.callStructured(
      "generate_mission",
      buildMissionGenerationPrompt(input),
      MISSION_GENERATION_JSON_SCHEMA,
      missionGenerationSchema
    );
  }
}
