import { createCourseLessons, groupLessonsIntoModules } from './create-lessons.js';

export const pythonModules = [
  { id: 'py-intro', title: '1. Premiers pas en Python', lessons: [
    { id: 'py-first-script', title: 'Écrire et exécuter son premier script', level: 'Débutant', duration: '12 min',
      introduction: 'Python est un langage lisible, utilisé pour l’automatisation, les données, le web et bien plus. Un script Python est un fichier .py exécuté ligne par ligne par l’interpréteur.',
      explanation: 'print() affiche une valeur dans la sortie standard. Les commentaires commencent par #. L’indentation définit les blocs de code.',
      callout: 'Python utilise l’indentation, pas des accolades, pour délimiter les blocs.',
      syntax: 'print("Bonjour")',
      lineByLine: 'print appelle la fonction d’affichage. La chaîne entre guillemets est la valeur à afficher. L’interpréteur exécute l’instruction immédiatement.',
      commonMistakes: 'Oublier les guillemets autour d’un texte ou mélanger espaces et tabulations dans l’indentation.',
      goodPractice: 'Utilise 4 espaces pour indenter et donne des noms explicites à tes fichiers .py.',
      example: { id: 'py-first-script', files: { python: 'nom = "Awa"\nprint("Bonjour", nom)\nprint(2 + 3)' }, expectedResult: 'Le script affiche un message et le résultat 5.' },
      exercises: [
        { prompt: 'Affiche le texte Bonjour Python avec print.', requiredSnippets: ['print(', 'Bonjour Python'], hint: 'Passe la chaîne à print.', explanation: 'print("Bonjour Python") affiche le texte.' },
        { prompt: 'Crée une variable ville avec la valeur Ouagadougou.', requiredSnippets: ['ville', 'Ouagadougou'], hint: 'Utilise = pour affecter.', explanation: 'ville = "Ouagadougou" stocke la valeur.' },
        { prompt: 'Ajoute un commentaire expliquant le script.', requiredSnippets: ['#'], hint: 'Un commentaire commence par #.', explanation: '# Ceci est un commentaire.' }
      ], takeaways: ['print() affiche une sortie.', 'Les commentaires commencent par #.', 'L’indentation fait partie de la syntaxe.'], shortExamples: [
        { title: 'Afficher', code: 'print("Hello")', note: 'Affiche une ligne.' },
        { title: 'Commentaire', code: '# commentaire\nprint(42)', note: 'Le commentaire est ignoré.' }
      ], keywords: ['print', 'script', 'commentaire', 'indentation']
    },
    { id: 'py-variables-types', title: 'Variables et types de base', level: 'Débutant', duration: '14 min',
      introduction: 'Une variable nomme une valeur. Python a des types dynamiques : le type est porté par la valeur. Les types de base incluent int, float, str, bool et None.',
      explanation: 'type() permet d’inspecter le type. Python convertit explicitement avec int(), float(), str() et bool().',
      callout: 'None représente l’absence de valeur, pas zéro ou une chaîne vide.',
      syntax: 'age = 20\nprix = 19.99\nnom = "Awa"\nactif = True',
      lineByLine: 'Chaque variable reçoit une valeur. Le nom référence l’objet. On peut réaffecter un autre type, mais c’est rarement souhaitable.',
      commonMistakes: 'Confondre = (affectation) et == (comparaison), ou oublier de convertir une entrée texte en nombre.',
      goodPractice: 'Utilise des noms clairs en snake_case et garde un type cohérent par variable.',
      example: { id: 'py-types', files: { python: 'age = 20\nprix = 2500.5\nnom = "Mariam"\nactif = True\nprint(nom, age)\nprint(type(prix))' }, expectedResult: 'Affiche les valeurs et le type float.' },
      exercises: [
        { prompt: 'Crée une variable entier avec la valeur 7.', requiredSnippets: ['=', '7'], hint: 'Affecte un entier.', explanation: 'nombre = 7 crée un int.' },
        { prompt: 'Convertis la chaîne "10" en entier avec int().', requiredSnippets: ['int(', '"10"'], hint: 'Utilise int().', explanation: 'int("10") renvoie 10.' },
        { prompt: 'Vérifie le type d’une variable avec type().', requiredSnippets: ['type('], hint: 'Passe la variable à type().', explanation: 'type(valeur) renvoie le type.' }
      ], takeaways: ['Python est dynamiquement typé.', 'Utilise int/float/str pour convertir.', 'None signifie absence de valeur.'], shortExamples: [
        { title: 'Types', code: 'x = 3\nprint(type(x))', note: 'Affiche <class \'int\'>.' },
        { title: 'Conversion', code: 'n = int("42")', note: 'Convertit une chaîne en entier.' }
      ], keywords: ['variables', 'int', 'float', 'str', 'bool', 'None', 'type']
    }
  ]},
  { id: 'py-control', title: '2. Conditions et boucles', lessons: [
    { id: 'py-conditions', title: 'Prendre des décisions avec if/elif/else', level: 'Débutant', duration: '14 min',
      introduction: 'Les conditions permettent d’exécuter un bloc selon un test booléen. Python utilise if, elif et else avec indentation.',
      explanation: 'Les comparaisons ==, !=, <, >, <=, >= renvoient True ou False. Les opérateurs logiques and, or, not combinent les tests.',
      callout: 'En Python, les blocs sont délimités par l’indentation et les deux-points.',
      syntax: 'if score >= 10:\n    print("Admis")\nelse:\n    print("À revoir")',
      lineByLine: 'if évalue la condition. Si elle est vraie, le bloc indenté s’exécute. Sinon, else prend le relais.',
      commonMistakes: 'Oublier les deux-points ou mal indenter le bloc.',
      goodPractice: 'Garde les conditions lisibles et évite les imbrications trop profondes.',
      example: { id: 'py-if', files: { python: 'note = 14\nif note >= 16:\n    print("Très bien")\nelif note >= 10:\n    print("Admis")\nelse:\n    print("Insuffisant")' }, expectedResult: 'Affiche Admis.' },
      exercises: [
        { prompt: 'Écris une condition qui teste si age est supérieur ou égal à 18.', requiredSnippets: ['if', 'age', '>=', '18', ':'], hint: 'Utilise if et :', explanation: 'if age >= 18: teste la majorité.' },
        { prompt: 'Ajoute une branche else.', requiredSnippets: ['else:'], hint: 'else se termine par :', explanation: 'else: gère le cas contraire.' },
        { prompt: 'Utilise and pour combiner deux conditions.', requiredSnippets: ['and'], hint: 'and combine deux booléens.', explanation: 'if a > 0 and b > 0: teste les deux.' }
      ], takeaways: ['if/elif/else structurent les décisions.', 'Les deux-points et l’indentation sont obligatoires.', 'and/or/not combinent les tests.'], shortExamples: [
        { title: 'Condition simple', code: 'if x > 0:\n    print("positif")', note: 'Le bloc indenté dépend du test.' }
      ], keywords: ['if', 'elif', 'else', 'and', 'or', 'not', 'comparaison']
    },
    { id: 'py-loops', title: 'Répéter avec for et while', level: 'Débutant', duration: '15 min',
      introduction: 'Les boucles répètent un bloc. for parcourt un itérable ; while répète tant qu’une condition reste vraie.',
      explanation: 'range(n) génère une séquence de nombres. break sort de la boucle ; continue passe à l’itération suivante.',
      callout: 'Une boucle while doit modifier sa condition, sinon elle peut devenir infinie.',
      syntax: 'for i in range(3):\n    print(i)',
      lineByLine: 'range(3) produit 0,1,2. À chaque tour, i prend la valeur suivante et le bloc s’exécute.',
      commonMistakes: 'Oublier d’incrémenter dans while ou modifier la liste parcourue.',
      goodPractice: 'Préférer for quand on connaît l’itérable ; utiliser while pour une condition ouverte.',
      example: { id: 'py-loop', files: { python: 'fruits = ["mangue", "banane", "pomme"]\nfor fruit in fruits:\n    print(fruit)\n\nn = 3\nwhile n > 0:\n    print(n)\n    n -= 1' }, expectedResult: 'Affiche les fruits puis 3,2,1.' },
      exercises: [
        { prompt: 'Parcours une liste noms avec for.', requiredSnippets: ['for', 'in', 'noms', ':'], hint: 'for element in noms:', explanation: 'for parcourt chaque élément.' },
        { prompt: 'Utilise range(5) dans une boucle for.', requiredSnippets: ['for', 'range(5)'], hint: 'range(5) donne 0 à 4.', explanation: 'for i in range(5): répète 5 fois.' },
        { prompt: 'Décrémente n dans une boucle while.', requiredSnippets: ['while', 'n -= 1'], hint: 'Modifie la condition.', explanation: 'n -= 1 évite une boucle infinie.' }
      ], takeaways: ['for parcourt un itérable.', 'while dépend d’une condition.', 'range() génère des séquences numériques.'], shortExamples: [
        { title: 'for + range', code: 'for i in range(3):\n    print(i)', note: '0, 1, 2' }
      ], keywords: ['for', 'while', 'range', 'break', 'continue', 'boucle']
    }
  ]},
  { id: 'py-data', title: '3. Fonctions et structures de données', lessons: [
    { id: 'py-functions', title: 'Définir des fonctions', level: 'Intermédiaire', duration: '16 min',
      introduction: 'Une fonction regroupe du code réutilisable. On la définit avec def, elle peut recevoir des paramètres et renvoyer une valeur avec return.',
      explanation: 'Les paramètres peuvent avoir des valeurs par défaut. Sans return, une fonction renvoie None.',
      callout: 'Une fonction doit avoir une responsabilité claire et un nom qui décrit son action.',
      syntax: 'def saluer(nom="ami"):\n    return f"Bonjour {nom}"',
      lineByLine: 'def déclare la fonction. nom a une valeur par défaut. return renvoie la chaîne formatée.',
      commonMistakes: 'Oublier return quand on attend une valeur, ou confondre afficher et renvoyer.',
      goodPractice: 'Écris des fonctions courtes, testables, avec des noms explicites.',
      example: { id: 'py-fn', files: { python: 'def total(prix, quantite=1):\n    return prix * quantite\n\nprint(total(500, 3))\nprint(total(500))' }, expectedResult: 'Affiche 1500 puis 500.' },
      exercises: [
        { prompt: 'Définis une fonction addition qui renvoie a + b.', requiredSnippets: ['def addition', 'return', 'a + b'], hint: 'Utilise def et return.', explanation: 'def addition(a, b): return a + b' },
        { prompt: 'Donne une valeur par défaut à un paramètre.', requiredSnippets: ['='], hint: 'param=valeur dans la signature.', explanation: 'def f(x=1): ...' },
        { prompt: 'Appelle la fonction greet avec l’argument "Awa".', requiredSnippets: ['greet(', '"Awa"'], hint: 'Utilise des parenthèses.', explanation: 'greet("Awa") appelle la fonction.' }
      ], takeaways: ['def définit une fonction.', 'return renvoie une valeur.', 'Les paramètres peuvent avoir des valeurs par défaut.'], shortExamples: [
        { title: 'Fonction', code: 'def carre(n):\n    return n * n', note: 'Renvoie le carré.' }
      ], keywords: ['def', 'return', 'paramètre', 'argument', 'fonction']
    },
    { id: 'py-collections', title: 'Listes, dictionnaires et tuples', level: 'Intermédiaire', duration: '16 min',
      introduction: 'Python propose des structures de données intégrées : list pour des séquences modifiables, tuple pour des séquences immuables, dict pour des paires clé-valeur.',
      explanation: 'Les listes ont des méthodes comme append, remove, sort. Les dictionnaires s’accèdent par clé avec dict["clé"] ou get().',
      callout: 'Choisis la structure selon le besoin : ordre, unicité, accès par clé, mutabilité.',
      syntax: 'fruits = ["mangue", "banane"]\nprofil = {"nom": "Awa", "age": 20}',
      lineByLine: 'La liste stocke des éléments ordonnés. Le dict associe des clés à des valeurs.',
      commonMistakes: 'Modifier une liste pendant l’itération ou accéder à une clé inexistante sans get().',
      goodPractice: 'Utilise get() pour les clés optionnelles et des compréhensions pour les transformations simples.',
      example: { id: 'py-collections', files: { python: 'fruits = ["mangue", "banane"]\nfruits.append("pomme")\nprint(fruits)\n\nprofil = {"nom": "Awa", "ville": "Bobo"}\nprint(profil.get("nom"))\nprint(profil.get("age", "inconnu"))' }, expectedResult: 'Affiche la liste mise à jour et les valeurs du dictionnaire.' },
      exercises: [
        { prompt: 'Ajoute "orange" à une liste fruits avec append.', requiredSnippets: ['fruits.append(', '"orange"'], hint: 'append ajoute à la fin.', explanation: 'fruits.append("orange")' },
        { prompt: 'Lis la clé nom dans un dictionnaire profil.', requiredSnippets: ['profil', 'nom'], hint: 'Utilise ["nom"] ou get.', explanation: 'profil["nom"] ou profil.get("nom")' },
        { prompt: 'Crée un tuple avec trois valeurs.', requiredSnippets: ['(', ',', ')'], hint: 'Les tuples utilisent des parenthèses.', explanation: 't = (1, 2, 3)' }
      ], takeaways: ['list est modifiable, tuple non.', 'dict associe clés et valeurs.', 'get() évite une erreur si la clé manque.'], shortExamples: [
        { title: 'Dict', code: 'user = {"nom": "Awa"}\nprint(user.get("nom"))', note: 'Accès par clé.' }
      ], keywords: ['list', 'dict', 'tuple', 'append', 'get', 'compréhension']
    }
  ]}
];

export const pythonLessons = createCourseLessons('python', pythonModules);
export const pythonCourse = groupLessonsIntoModules('python', 'Python', pythonLessons);
