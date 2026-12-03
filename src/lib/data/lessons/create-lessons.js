export function createCourseLessons(courseId, modules) {
  return modules.flatMap((module, moduleIndex) => module.lessons.map((lesson, lessonIndex) => {
    const id = lesson.id;
    const exercises = lesson.exercises.map((exercise, index) => ({
      id: `${id}-exercise-${index + 1}`,
      type: 'code',
      level: ['Facile', 'Intermédiaire', 'Défi'][index],
      prompt: exercise.prompt,
      requiredSnippets: exercise.requiredSnippets,
      hint: exercise.hint,
      explanation: exercise.explanation
    }));

    const commonMistakes = lesson.commonMistakesList
      ?? (Array.isArray(lesson.commonMistakes) ? lesson.commonMistakes : [lesson.commonMistakes].filter(Boolean));
    const takeaways = lesson.takeaways
      ?? lesson.summary
      ?? [lesson.explanation, lesson.goodPractice, lesson.callout].filter(Boolean).slice(0, 4);
    const fileKey = lesson.example?.files?.[courseId]
      ? courseId
      : courseId === 'javascript' ? 'javascript' : courseId === 'css' ? 'css' : 'html';
    const shortExamples = lesson.shortExamples ?? [
      lesson.syntax ? { title: 'Syntaxe', code: lesson.syntax, note: lesson.lineByLine ?? lesson.explanation } : null,
      lesson.example?.files?.[fileKey]
        ? {
            title: 'Exemple court',
            code: lesson.example.files[fileKey],
            note: lesson.example.expectedResult
          }
        : null
    ].filter(Boolean);

    return {
      ...lesson,
      courseId,
      slug: id,
      moduleId: module.id,
      moduleTitle: module.title,
      moduleIndex,
      lessonIndex,
      duration: lesson.duration ?? '12 min',
      prerequisites: lesson.prerequisites ?? 'Aucune connaissance préalable requise.',
      objectives: lesson.objectives ?? [
        `Comprendre ${lesson.title.toLocaleLowerCase('fr')}`,
        'Lire et modifier un exemple concret',
        'Repérer les erreurs courantes'
      ],
      sections: [
        { title: 'Comprendre la notion', body: lesson.introduction, code: lesson.syntax, explanation: lesson.explanation },
        {
          title: 'Lire l’exemple pas à pas',
          body: lesson.lineByLine,
          code: lesson.example.files[fileKey] ?? lesson.example.files[courseId === 'javascript' ? 'javascript' : lesson.example.files.css || lesson.example.files.html],
          explanation: lesson.goodPractice
        },
        { title: 'Méthode et bonnes pratiques', body: lesson.goodPractice, callout: lesson.callout }
      ],
      commonMistakes,
      takeaways,
      shortExamples,
      exercises,
      summary: takeaways,
      related: lesson.related ?? [],
      keywords: [...new Set([...(lesson.keywords ?? []), 'syntaxe', 'erreurs fréquentes', 'à retenir'])].filter(Boolean)
    };
  }));
}

export function groupLessonsIntoModules(courseId, courseTitle, lessons) {
  const grouped = new Map();
  for (const lesson of lessons) {
    if (!grouped.has(lesson.moduleId)) {
      grouped.set(lesson.moduleId, { id: lesson.moduleId, title: lesson.moduleTitle, lessons: [] });
    }
    grouped.get(lesson.moduleId).lessons.push(lesson);
  }
  return { id: courseId, title: courseTitle, modules: [...grouped.values()] };
}
