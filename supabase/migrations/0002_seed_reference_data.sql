-- ============================================================================
-- Reference data: error categories, vocabulary topics, mission phases.
-- Safe to re-run (upserts on natural keys).
-- ============================================================================

insert into grammar_errors (category, label, error_group, description) values
  ('articles', 'Articles', 'grammar', 'Missing, extra, or wrong use of a/an/the.'),
  ('subject_verb_agreement', 'Subject–Verb Agreement', 'grammar', 'Verb form does not match its subject in number.'),
  ('verb_tense', 'Verb Tense', 'grammar', 'Inconsistent or incorrect tense for the intended time reference.'),
  ('prepositions', 'Prepositions', 'grammar', 'Wrong or missing preposition after a verb, noun, or adjective.'),
  ('countable_uncountable', 'Countable / Uncountable Nouns', 'grammar', 'Treating an uncountable noun as countable or vice versa.'),
  ('sentence_fragments', 'Sentence Fragments', 'grammar', 'An incomplete sentence punctuated as if it were complete.'),
  ('run_on_sentences', 'Run-on Sentences', 'grammar', 'Two or more independent clauses joined without correct punctuation or a conjunction.'),
  ('relative_clauses', 'Relative Clauses', 'grammar', 'Incorrect relative pronoun or clause structure.'),
  ('conditionals', 'Conditionals', 'grammar', 'Mismatched conditional clause and main clause forms.'),
  ('complex_sentence_errors', 'Complex Sentence Errors', 'grammar', 'A subordinate clause is malformed or misattached.'),
  ('word_choice', 'Word Choice', 'vocabulary', 'A word exists but is imprecise or not what a proficient writer would choose.'),
  ('collocation', 'Collocations', 'vocabulary', 'Individually correct words that do not naturally combine in English.'),
  ('repetition', 'Repetition', 'vocabulary', 'The same word or phrase repeated where a synonym or paraphrase would read better.'),
  ('informal_language', 'Informal Language', 'vocabulary', 'Spoken or informal register used in an academic context.'),
  ('unnatural_expression', 'Unnatural Expression', 'vocabulary', 'Grammatically valid but not how a native speaker would phrase the idea.'),
  ('wrong_word_form', 'Wrong Word Form', 'vocabulary', 'Correct root word, wrong part of speech (e.g. "economic" for "economical").'),
  ('linking_words', 'Linking Words', 'coherence', 'Missing, overused, or misused cohesive devices.'),
  ('paragraph_structure', 'Paragraph Structure', 'coherence', 'A paragraph lacks a clear topic sentence, development, or unity.'),
  ('logical_progression', 'Logical Progression', 'coherence', 'Ideas do not follow a clear, logical order.'),
  ('referencing', 'Referencing', 'coherence', 'Pronoun or reference word is ambiguous or unclear.'),
  ('unclear_position', 'Unclear Position', 'task_response', 'The writer''s opinion or stance is not clearly stated.'),
  ('insufficient_development', 'Insufficient Development', 'task_response', 'An idea is stated but not explained, justified, or illustrated.'),
  ('irrelevant_example', 'Irrelevant Example', 'task_response', 'An example does not actually support the point it is attached to.'),
  ('incomplete_answer', 'Incomplete Answer', 'task_response', 'One part of the question is not addressed at all.')
on conflict (category) do update set
  label = excluded.label,
  error_group = excluded.error_group,
  description = excluded.description;

insert into topics (slug, name, description) values
  ('education', 'Education', 'Schooling, universities, learning outcomes, access to education.'),
  ('technology', 'Technology', 'Digital tools, automation, the internet, AI.'),
  ('environment', 'Environment', 'Climate change, conservation, pollution, sustainability.'),
  ('health', 'Health', 'Public health, healthcare systems, lifestyle, nutrition.'),
  ('crime', 'Crime', 'Crime prevention, punishment, the justice system.'),
  ('government', 'Government', 'Public policy, funding priorities, regulation.'),
  ('work', 'Work', 'Employment, careers, workplace culture, remote work.'),
  ('globalisation', 'Globalisation', 'International trade, cultural exchange, global interdependence.'),
  ('transportation', 'Transportation', 'Public transport, cars, infrastructure, urban mobility.'),
  ('culture', 'Culture', 'Traditions, heritage, cultural identity and change.'),
  ('media', 'Media', 'News, journalism, social media, information consumption.'),
  ('advertising', 'Advertising', 'Marketing, consumerism, persuasion techniques.'),
  ('tourism', 'Tourism', 'Travel, the tourism industry, its impact on destinations.'),
  ('urbanisation', 'Urbanisation', 'City growth, housing, infrastructure pressure.'),
  ('family', 'Family', 'Family structure, parenting, generational change.'),
  ('science', 'Science', 'Scientific research, funding, innovation.'),
  ('economy', 'Economy', 'Economic growth, inequality, trade, taxation.')
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description;

insert into mission_phases (id, name, range_start, range_end, description, focus) values
  (1, 'IELTS Foundations', 1, 20, 'Understand the exam, the criteria, and the building blocks of a Task 2 answer.', 'Orientation'),
  (2, 'Band 7-8 Sentences', 21, 50, 'Write accurate, natural, academically-toned sentences.', 'Sentence craft'),
  (3, 'Paragraph Mastery', 51, 80, 'Build well-developed, unified body paragraphs.', 'Paragraphing'),
  (4, 'Task 2 Opinion Essays', 81, 120, 'Plan and write full opinion essays under real exam constraints.', 'Opinion essays'),
  (5, 'Discussion Essays', 121, 155, 'Discuss both views convincingly before giving your own opinion.', 'Discussion essays'),
  (6, 'Problem / Solution Essays', 156, 185, 'Analyse causes and propose realistic solutions.', 'Problem/solution'),
  (7, 'Advantages / Disadvantages', 186, 215, 'Weigh advantages and disadvantages with balance and precision.', 'Adv/disadv essays'),
  (8, 'Task 1 Charts', 216, 275, 'Describe line graphs, bar charts, pie charts, tables, and mixed charts.', 'Task 1 data reports'),
  (9, 'Process & Maps', 276, 305, 'Describe processes and map changes clearly and sequentially.', 'Task 1 process/maps'),
  (10, 'Band 8 Mastery', 306, 365, 'Full timed practice, mixed drills, and mock exams at Band 8 standard.', 'Mastery & exam readiness')
on conflict (id) do update set
  name = excluded.name,
  range_start = excluded.range_start,
  range_end = excluded.range_end,
  description = excluded.description,
  focus = excluded.focus;
