import { createCourseLessons, groupLessonsIntoModules } from './create-lessons.js';

export const phpModules = [
  { id: 'php-intro', title: '1. Premiers pas en PHP', lessons: [
    { id: 'php-first-script', title: 'Écrire son premier script PHP', level: 'Débutant', duration: '12 min',
      introduction: 'PHP est un langage serveur largement utilisé pour générer des pages web dynamiques. Un script PHP s’exécute sur le serveur et peut produire du HTML.',
      explanation: 'Le code PHP se place entre <?php et ?>. echo affiche du contenu. Les variables commencent par $.',
      callout: 'PHP s’exécute côté serveur : le navigateur reçoit le résultat, pas le code source.',
      syntax: '<?php\necho "Bonjour";',
      lineByLine: '<?php ouvre le bloc PHP. echo envoie la chaîne en sortie. Le point-virgule termine l’instruction.',
      commonMistakes: 'Oublier le $ devant une variable ou le point-virgule en fin d’instruction.',
      goodPractice: 'Sépare la logique PHP de la présentation HTML autant que possible.',
      example: { id: 'php-first', files: { php: '<?php\n$nom = "Awa";\necho "Bonjour " . $nom;\n?>' }, expectedResult: 'Affiche Bonjour Awa.' },
      exercises: [
        { prompt: 'Affiche Bonjour PHP avec echo.', requiredSnippets: ['echo', 'Bonjour PHP'], hint: 'Utilise echo.', explanation: 'echo "Bonjour PHP";' },
        { prompt: 'Crée une variable $ville avec la valeur Bobo.', requiredSnippets: ['$ville', 'Bobo'], hint: 'Les variables commencent par $.', explanation: '$ville = "Bobo";' },
        { prompt: 'Concatène deux chaînes avec le point.', requiredSnippets: ['.'], hint: 'Le point concatène en PHP.', explanation: 'echo "A" . "B";' }
      ], takeaways: ['PHP s’exécute côté serveur.', 'Les variables commencent par $.', 'echo affiche du contenu.'], shortExamples: [
        { title: 'Variable + echo', code: '<?php\n$nom = "Awa";\necho $nom;', note: 'Affiche la variable.' }
      ], keywords: ['php', 'echo', 'variable', 'serveur', 'syntaxe']
    },
    { id: 'php-types', title: 'Variables, types et opérateurs', level: 'Débutant', duration: '14 min',
      introduction: 'PHP gère des types comme string, int, float, bool, array et null. Les opérateurs permettent de calculer, comparer et concaténer.',
      explanation: 'var_dump() affiche le type et la valeur. === compare valeur et type ; == compare avec conversion de type.',
      callout: 'Préférer === à == pour éviter les conversions inattendues.',
      syntax: '$age = 20;\n$prix = 19.99;\n$actif = true;',
      lineByLine: 'Chaque variable commence par $. PHP déduit le type de la valeur affectée.',
      commonMistakes: 'Utiliser == au lieu de === ou oublier les guillemets autour des clés de tableau associatif.',
      goodPractice: 'Utilise des comparaisons strictes et des noms de variables explicites.',
      example: { id: 'php-types', files: { php: '<?php\n$prix = 2500;\n$quantite = 2;\n$total = $prix * $quantite;\necho "Total: $total";\nvar_dump($total);\n?>' }, expectedResult: 'Affiche le total et son type.' },
      exercises: [
        { prompt: 'Crée une variable $age avec le nombre 18.', requiredSnippets: ['$age', '18'], hint: 'Variable $ + affectation.', explanation: '$age = 18;' },
        { prompt: 'Compare $a et $b strictement avec ===.', requiredSnippets: ['==='], hint: 'Triple égal.', explanation: '$a === $b compare type et valeur.' },
        { prompt: 'Utilise var_dump pour inspecter une variable.', requiredSnippets: ['var_dump('], hint: 'Passe la variable.', explanation: 'var_dump($x);' }
      ], takeaways: ['Les variables PHP commencent par $.', '=== est la comparaison stricte.', 'var_dump() aide au débogage.'], shortExamples: [
        { title: 'Comparaison stricte', code: 'var_dump(0 === "0");', note: 'Renvoie false.' }
      ], keywords: ['types', 'int', 'string', 'bool', '===', 'var_dump']
    }
  ]},
  { id: 'php-control', title: '2. Conditions, boucles et fonctions', lessons: [
    { id: 'php-conditions-loops', title: 'Contrôler le flux', level: 'Débutant', duration: '15 min',
      introduction: 'PHP propose if/elseif/else, switch, for, foreach et while pour contrôler l’exécution. foreach est idéal pour parcourir les tableaux.',
      explanation: 'La condition s’écrit entre parenthèses. Les blocs utilisent des accolades. foreach ($items as $item) parcourt chaque valeur.',
      callout: 'foreach est plus lisible que for quand tu parcours un tableau complet.',
      syntax: 'if ($score >= 10) {\n  echo "Admis";\n} else {\n  echo "À revoir";\n}',
      lineByLine: 'La condition est évaluée. Si vraie, le premier bloc s’exécute ; sinon le bloc else.',
      commonMistakes: 'Oublier les accolades ou utiliser = au lieu de ==/=== dans une condition.',
      goodPractice: 'Utilise foreach pour les tableaux et garde les conditions simples.',
      example: { id: 'php-flow', files: { php: '<?php\n$fruits = ["mangue", "banane", "pomme"];\nforeach ($fruits as $fruit) {\n  echo $fruit . "\\n";\n}\n?>' }, expectedResult: 'Affiche chaque fruit sur une ligne.' },
      exercises: [
        { prompt: 'Écris une condition if qui teste si $age >= 18.', requiredSnippets: ['if', '$age', '>=', '18'], hint: 'if ($age >= 18) { ... }', explanation: 'Teste la majorité.' },
        { prompt: 'Parcours un tableau $items avec foreach.', requiredSnippets: ['foreach', '$items', 'as'], hint: 'foreach ($items as $item)', explanation: 'foreach parcourt les valeurs.' },
        { prompt: 'Écris une boucle for de 0 à 4.', requiredSnippets: ['for', '$i', '< 5', '$i++'], hint: 'for ($i=0; $i<5; $i++)', explanation: 'Boucle compteur classique.' }
      ], takeaways: ['if/elseif/else gèrent les branches.', 'foreach est adapté aux tableaux.', 'Les accolades délimitent les blocs.'], shortExamples: [
        { title: 'foreach', code: 'foreach ($arr as $v) { echo $v; }', note: 'Parcourt un tableau.' }
      ], keywords: ['if', 'foreach', 'for', 'while', 'switch']
    },
    { id: 'php-functions', title: 'Fonctions et tableaux', level: 'Intermédiaire', duration: '16 min',
      introduction: 'Les fonctions PHP encapsulent une logique réutilisable. Les tableaux peuvent être indexés ou associatifs, et PHP fournit de nombreuses fonctions pour les manipuler.',
      explanation: 'function nom($param) { ... } définit une fonction. Les tableaux associatifs utilisent des clés => valeurs. array_map, array_filter et count sont fréquents.',
      callout: 'Les tableaux associatifs sont au cœur de beaucoup de données PHP.',
      syntax: 'function bonjour($nom = "ami") {\n  return "Bonjour $nom";\n}',
      lineByLine: 'function déclare la fonction. Le paramètre a une valeur par défaut. return renvoie la chaîne.',
      commonMistakes: 'Oublier return ou confondre tableaux indexés et associatifs.',
      goodPractice: 'Type tes paramètres/retours quand c’est possible et valide les entrées.',
      example: { id: 'php-fn', files: { php: '<?php\nfunction total($prix, $qte = 1) {\n  return $prix * $qte;\n}\n$profil = ["nom" => "Awa", "ville" => "Bobo"];\necho total(500, 3) . "\\n";\necho $profil["nom"];\n?>' }, expectedResult: 'Affiche 1500 et Awa.' },
      exercises: [
        { prompt: 'Définis une fonction addition qui renvoie $a + $b.', requiredSnippets: ['function addition', 'return', '$a + $b'], hint: 'function addition($a,$b) { ... }', explanation: 'Renvoie la somme.' },
        { prompt: 'Crée un tableau associatif avec une clé nom.', requiredSnippets: ['=>', 'nom'], hint: '"nom" => "valeur"', explanation: 'Clé => valeur.' },
        { prompt: 'Utilise count() sur un tableau.', requiredSnippets: ['count('], hint: 'count($arr)', explanation: 'count renvoie le nombre d’éléments.' }
      ], takeaways: ['function définit une fonction réutilisable.', 'Les tableaux associatifs utilisent =>.', 'count/array_map/array_filter sont des utilitaires clés.'], shortExamples: [
        { title: 'Tableau associatif', code: '$user = ["nom" => "Awa"];', note: 'Paire clé/valeur.' }
      ], keywords: ['function', 'return', 'array', 'associatif', 'count', 'array_map']
    }
  ]},
  { id: 'php-web', title: '3. PHP pour le web', lessons: [
    { id: 'php-forms', title: 'Formulaires, superglobales et sécurité', level: 'Intermédiaire', duration: '18 min',
      introduction: 'PHP reçoit les données de formulaires via $_GET, $_POST et $_REQUEST. Comme toute entrée externe, ces données doivent être validées et échappées avant affichage.',
      explanation: 'htmlspecialchars() échappe les caractères HTML pour limiter les injections XSS. filter_input() aide à valider/filtrer les entrées.',
      callout: 'N’affiche jamais une entrée utilisateur brute dans du HTML sans échappement.',
      syntax: '$nom = htmlspecialchars($_POST["nom"] ?? "", ENT_QUOTES, "UTF-8");',
      lineByLine: '?? fournit une valeur par défaut si la clé manque. htmlspecialchars convertit les caractères spéciaux en entités HTML sûres.',
      commonMistakes: 'Faire confiance à $_POST/$_GET ou oublier l’encodage UTF-8 lors de l’échappement.',
      goodPractice: 'Valide, filtre, échappe à la sortie, et utilise des requêtes préparées pour la base de données.',
      example: { id: 'php-form', files: { php: '<?php\n$nom = htmlspecialchars($_POST["nom"] ?? "", ENT_QUOTES, "UTF-8");\nif ($nom !== "") {\n  echo "Bonjour $nom";\n} else {\n  echo "Entrez un nom";\n}\n?>' }, expectedResult: 'Affiche un message sécurisé selon l’entrée.' },
      exercises: [
        { prompt: 'Lis le champ nom depuis $_POST avec une valeur par défaut vide.', requiredSnippets: ['$_POST', 'nom', '??', '""'], hint: 'Utilise l’opérateur ??', explanation: '$_POST["nom"] ?? ""' },
        { prompt: 'Échappe une valeur avec htmlspecialchars.', requiredSnippets: ['htmlspecialchars('], hint: 'Passe la valeur et ENT_QUOTES.', explanation: 'htmlspecialchars($val, ENT_QUOTES, "UTF-8")' },
        { prompt: 'Teste si la valeur n’est pas vide avant affichage.', requiredSnippets: ['if', '!==', '""'], hint: 'Compare à une chaîne vide.', explanation: 'if ($nom !== "") { ... }' }
      ], takeaways: ['$_GET/$_POST contiennent les entrées utilisateur.', 'Valide et échappe toujours les entrées.', 'htmlspecialchars limite les XSS à l’affichage.'], shortExamples: [
        { title: 'Échappement', code: 'echo htmlspecialchars($nom, ENT_QUOTES, "UTF-8");', note: 'Sortie HTML sûre.' }
      ], keywords: ['$_POST', '$_GET', 'htmlspecialchars', 'validation', 'sécurité', 'XSS']
    }
  ]}
];

export const phpLessons = createCourseLessons('php', phpModules);
export const phpCourse = groupLessonsIntoModules('php', 'PHP', phpLessons);
