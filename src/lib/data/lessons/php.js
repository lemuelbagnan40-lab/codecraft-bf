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
    },
    { id: 'php-validation', title: 'Validation avancée et gestion des erreurs', level: 'Intermédiaire', duration: '18 min',
      introduction: 'La validation garantit que les données reçues ont le format attendu avant de les utiliser. PHP propose filter_var, filter_input et des exceptions pour gérer les cas invalides.',
      explanation: 'Valide le type, la longueur, le format (email, int) et la présence. Distingue validation (est-ce acceptable ?) et échappement (affichage sûr). Les exceptions structurent les erreurs métier.',
      callout: 'Valide côté serveur même si tu as déjà validé côté client : le client n’est pas fiable.',
      syntax: '$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);\nif ($email === false) { /* invalide */ }',
      lineByLine: 'filter_input lit et valide en une étape. FILTER_VALIDATE_EMAIL renvoie l’email ou false/null selon le cas.',
      commonMistakes: 'Faire confiance à la validation client seule, ou confondre validation et échappement.',
      goodPractice: 'Valide tôt, renvoie des messages d’erreur clairs, et n’expose pas les détails internes en production.',
      example: { id: 'php-valid', files: { php: '<?php\nfunction validerEmail($email) {\n  $email = trim($email ?? "");\n  if ($email === "") {\n    throw new InvalidArgumentException("Email requis");\n  }\n  $ok = filter_var($email, FILTER_VALIDATE_EMAIL);\n  if ($ok === false) {\n    throw new InvalidArgumentException("Email invalide");\n  }\n  return $ok;\n}\n\ntry {\n  echo validerEmail("awa@example.com");\n} catch (InvalidArgumentException $e) {\n  echo "Erreur: " . $e->getMessage();\n}\n?>' }, expectedResult: 'Affiche l’email validé.' },
      exercises: [
        { prompt: 'Valide un email avec filter_var et FILTER_VALIDATE_EMAIL.', requiredSnippets: ['filter_var', 'FILTER_VALIDATE_EMAIL'], hint: 'filter_var($email, FILTER_VALIDATE_EMAIL)', explanation: 'Renvoie l’email ou false.' },
        { prompt: 'Lève une InvalidArgumentException si une valeur est vide.', requiredSnippets: ['throw', 'InvalidArgumentException'], hint: 'throw new InvalidArgumentException(...)', explanation: 'Signale une erreur de validation.' },
        { prompt: 'Attrape l’exception avec try/catch.', requiredSnippets: ['try', 'catch'], hint: 'try { ... } catch (...) { ... }', explanation: 'Gère l’erreur proprement.' }
      ], takeaways: ['Valide toujours côté serveur.', 'filter_var/filter_input simplifient la validation.', 'Les exceptions rendent les erreurs explicites.'], shortExamples: [
        { title: 'filter_var', code: '$ok = filter_var($v, FILTER_VALIDATE_INT);', note: 'Valide un entier.' }
      ], keywords: ['validation', 'filter_var', 'filter_input', 'exception', 'try', 'catch']
    }
  ]},
  { id: 'php-data', title: '4. Sessions, fichiers et base de données', lessons: [
    { id: 'php-sessions', title: 'Sessions et cookies', level: 'Intermédiaire', duration: '17 min',
      introduction: 'HTTP est sans état : chaque requête est indépendante. Les sessions permettent de garder des informations entre requêtes (connexion, panier) côté serveur, identifiées par un cookie.',
      explanation: 'session_start() ouvre la session. $_SESSION stocke les données. Les cookies sont stockés côté client avec setcookie() et doivent être utilisés avec prudence.',
      callout: 'Régénère l’ID de session après connexion (session_regenerate_id) pour limiter la fixation de session.',
      syntax: 'session_start();\n$_SESSION["user"] = "Awa";',
      lineByLine: 'session_start initialise ou reprend la session. $_SESSION persiste les données entre requêtes.',
      commonMistakes: 'Oublier session_start() avant d’accéder à $_SESSION, ou stocker des données sensibles dans un cookie.',
      goodPractice: 'Stocke le minimum en session, régénère l’ID à la connexion, et configure les flags Secure/HttpOnly/SameSite sur les cookies.',
      example: { id: 'php-session', files: { php: '<?php\nsession_start();\n\nif (!isset($_SESSION["visites"])) {\n  $_SESSION["visites"] = 0;\n}\n$_SESSION["visites"]++;\n\necho "Visites: " . $_SESSION["visites"];\n// Pour déconnecter: $_SESSION = []; session_destroy();\n?>' }, expectedResult: 'Affiche un compteur de visites qui s’incrémente à chaque requête (en contexte serveur).' },
      exercises: [
        { prompt: 'Démarre une session PHP.', requiredSnippets: ['session_start()'], hint: 'Appelle session_start() avant tout output.', explanation: 'session_start() initialise la session.' },
        { prompt: 'Stocke une valeur dans $_SESSION.', requiredSnippets: ['$_SESSION', '='], hint: '$_SESSION["clé"] = valeur;', explanation: '$_SESSION est un tableau associatif.' },
        { prompt: 'Détruis la session proprement.', requiredSnippets: ['session_destroy'], hint: 'Vide $_SESSION puis session_destroy().', explanation: 'session_destroy() supprime la session.' }
      ], takeaways: ['session_start() est obligatoire avant d’utiliser $_SESSION.', 'Les sessions gardent l’état côté serveur.', 'Sécurise les cookies et régénère l’ID de session.'], shortExamples: [
        { title: 'Lire session', code: '$user = $_SESSION["user"] ?? null;', note: 'Lecture avec valeur par défaut.' }
      ], keywords: ['session', '$_SESSION', 'cookie', 'session_start', 'authentification']
    },
    { id: 'php-pdo', title: 'Base de données avec PDO', level: 'Intermédiaire', duration: '20 min',
      introduction: 'PDO (PHP Data Objects) fournit une interface sûre pour accéder aux bases de données. Les requêtes préparées protègent contre les injections SQL.',
      explanation: 'new PDO(...) crée la connexion. prepare() + execute() sépare la requête SQL des données. fetch/fetchAll récupèrent les résultats. Utilise les exceptions PDO pour les erreurs.',
      callout: 'N’insère jamais de variable utilisateur directement dans une chaîne SQL : utilise toujours des requêtes préparées.',
      syntax: '$stmt = $pdo->prepare("SELECT * FROM users WHERE id = :id");\n$stmt->execute(["id" => $id]);\n$user = $stmt->fetch();',
      lineByLine: 'prepare définit la requête avec un paramètre nommé. execute fournit la valeur. fetch lit une ligne.',
      commonMistakes: 'Concaténer des entrées utilisateur dans le SQL, ou oublier de configurer PDO::ERRMODE_EXCEPTION.',
      goodPractice: 'Active ERRMODE_EXCEPTION, utilise des requêtes préparées, et limite les colonnes sélectionnées.',
      example: { id: 'php-pdo', files: { php: '<?php\ntry {\n  $pdo = new PDO("sqlite::memory:");\n  $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n  $pdo->exec("CREATE TABLE users (id INTEGER PRIMARY KEY, nom TEXT)");\n\n  $stmt = $pdo->prepare("INSERT INTO users (nom) VALUES (:nom)");\n  $stmt->execute(["nom" => "Awa"]);\n  $stmt->execute(["nom" => "Mariam"]);\n\n  $rows = $pdo->query("SELECT nom FROM users ORDER BY id")->fetchAll(PDO::FETCH_COLUMN);\n  echo implode(", ", $rows);\n} catch (PDOException $e) {\n  echo "Erreur DB";\n}\n?>' }, expectedResult: 'Affiche Awa, Mariam depuis une base SQLite en mémoire.' },
      exercises: [
        { prompt: 'Crée une connexion PDO avec gestion d’erreur par exception.', requiredSnippets: ['new PDO', 'ERRMODE_EXCEPTION'], hint: 'setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION)', explanation: 'Active les exceptions PDO.' },
        { prompt: 'Prépare et exécute une requête avec un paramètre nommé.', requiredSnippets: ['prepare', 'execute', ':'], hint: 'prepare("... :id") puis execute(["id" => ...])', explanation: 'Requête préparée sûre.' },
        { prompt: 'Récupère les résultats avec fetchAll.', requiredSnippets: ['fetchAll'], hint: '$stmt->fetchAll()', explanation: 'Lit toutes les lignes.' }
      ], takeaways: ['PDO unifie l’accès aux bases de données.', 'Les requêtes préparées empêchent l’injection SQL.', 'ERRMODE_EXCEPTION rend les erreurs visibles.'], shortExamples: [
        { title: 'Requête préparée', code: '$stmt = $pdo->prepare("SELECT * FROM t WHERE id=?");\n$stmt->execute([$id]);', note: 'Paramètre positionnel.' }
      ], keywords: ['PDO', 'SQL', 'requête préparée', 'prepare', 'execute', 'injection SQL']
    }
  ]},
  { id: 'php-archi', title: '5. Architecture, Composer et projet', lessons: [
    { id: 'php-composer', title: 'Composer, autoloading et organisation', level: 'Avancé', duration: '18 min',
      introduction: 'Composer est le gestionnaire de dépendances de PHP. Il installe des paquets, génère un autoloader PSR-4, et permet de structurer un projet proprement.',
      explanation: 'composer.json décrit le projet et ses dépendances. composer install installe. vendor/autoload.php charge automatiquement les classes. PSR-4 mappe les namespaces aux dossiers.',
      callout: 'Ne commite pas vendor/ ; commite composer.json et composer.lock.',
      syntax: '{\n  "autoload": { "psr-4": { "App\\\\": "src/" } },\n  "require": { "monolog/monolog": "^3.0" }\n}',
      lineByLine: 'psr-4 mappe le namespace App\\ au dossier src/. require liste les dépendances avec contraintes de version.',
      commonMistakes: 'Oublier composer dump-autoload après changement d’autoload, ou modifier vendor/ à la main.',
      goodPractice: 'Utilise PSR-4, sépare src/ et public/, et verrouille les versions avec composer.lock.',
      example: { id: 'php-composer', files: { php: '<?php\n// composer.json: { "autoload": { "psr-4": { "App\\\\": "src/" } } }\n// puis: composer dump-autoload\n// require __DIR__ . "/vendor/autoload.php";\n\n// Simulation d\'une classe autoloadée:\nnamespace App;\n\nclass Greeter {\n  public function hello(string $name): string {\n    return "Bonjour $name";\n  }\n}\n\n$g = new Greeter();\necho $g->hello("Awa");\n?>' }, expectedResult: 'Affiche Bonjour Awa. En projet réel, la classe serait dans src/Greeter.php.' },
      exercises: [
        { prompt: 'Déclare un autoload PSR-4 pour le namespace App\\ vers src/.', requiredSnippets: ['psr-4', 'App\\\\', 'src/'], hint: '"psr-4": { "App\\\\": "src/" }', explanation: 'Mappe namespace à dossier.' },
        { prompt: 'Inclus l’autoloader Composer.', requiredSnippets: ['vendor/autoload.php', 'require'], hint: 'require __DIR__ . "/vendor/autoload.php";', explanation: 'Charge l’autoloader.' },
        { prompt: 'Ajoute une dépendance avec composer require (syntaxe commande).', requiredSnippets: ['composer require'], hint: 'composer require vendor/package', explanation: 'Installe et met à jour composer.json.' }
      ], takeaways: ['Composer gère dépendances et autoloading.', 'PSR-4 structure le mapping namespace/dossier.', 'Commite composer.lock, pas vendor/.'], shortExamples: [
        { title: 'Autoload', code: 'require "vendor/autoload.php";\n$obj = new App\\Service();', note: 'Classe chargée automatiquement.' }
      ], keywords: ['Composer', 'autoload', 'PSR-4', 'namespace', 'vendor', 'composer.json']
    },
    { id: 'php-mini-project', title: 'Mini-projet : API de tâches en PHP', level: 'Avancé', duration: '22 min',
      introduction: 'Ce mini-projet combine routing simple, validation, PDO, réponses JSON et gestion d’erreurs. Tu construis une petite API de tâches.',
      explanation: 'On structure le code en fonctions/petites classes : connexion DB, validation, handlers. Chaque endpoint vérifie la méthode HTTP, valide l’entrée, interroge la DB et renvoie du JSON.',
      callout: 'Même un petit projet doit valider les entrées, utiliser des requêtes préparées et renvoyer des codes HTTP corrects.',
      syntax: 'http_response_code(201);\nheader("Content-Type: application/json");\necho json_encode(["ok" => true]);',
      lineByLine: 'On définit le code HTTP, le header JSON, puis on encode la réponse. La DB est interrogée via PDO préparé.',
      commonMistakes: 'Mélanger HTML et JSON, oublier les codes HTTP, ou ne pas valider les entrées.',
      goodPractice: 'Sépare routing, validation, accès données et formatage réponse. Utilise des exceptions et un handler d’erreur central.',
      example: { id: 'php-project', files: { php: '<?php\nheader("Content-Type: application/json; charset=utf-8");\ntry {\n  $pdo = new PDO("sqlite::memory:");\n  $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n  $pdo->exec("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER DEFAULT 0)");\n\n  function createTask(PDO $pdo, string $title): array {\n    $title = trim($title);\n    if ($title === "") throw new InvalidArgumentException("title requis");\n    $stmt = $pdo->prepare("INSERT INTO tasks(title) VALUES (:title)");\n    $stmt->execute(["title" => $title]);\n    return ["id" => (int)$pdo->lastInsertId(), "title" => $title, "done" => false];\n  }\n\n  $task = createTask($pdo, "Apprendre PHP");\n  echo json_encode(["data" => $task], JSON_UNESCAPED_UNICODE);\n} catch (Throwable $e) {\n  http_response_code(400);\n  echo json_encode(["error" => "Requête invalide"]);\n}\n?>' }, expectedResult: 'Renvoie un JSON avec la tâche créée.' },
      exercises: [
        { prompt: 'Renvoie une réponse JSON avec header Content-Type approprié.', requiredSnippets: ['Content-Type: application/json', 'json_encode'], hint: 'header(...) puis echo json_encode(...)', explanation: 'Réponse API JSON.' },
        { prompt: 'Valide le titre avant insertion et lève une exception si vide.', requiredSnippets: ['trim', 'InvalidArgumentException'], hint: 'Vérifie la chaîne vide.', explanation: 'Validation serveur.' },
        { prompt: 'Insère la tâche avec une requête PDO préparée.', requiredSnippets: ['prepare', 'execute', ':title'], hint: 'prepare INSERT ... :title', explanation: 'Insertion sécurisée.' }
      ], takeaways: ['Une API propre sépare validation, DB et réponse.', 'Toujours valider et utiliser des requêtes préparées.', 'Renvoie des codes HTTP et JSON cohérents.'], shortExamples: [
        { title: 'Réponse erreur', code: 'http_response_code(400);\necho json_encode(["error"=>"bad"]);', note: 'Erreur JSON claire.' }
      ], keywords: ['API', 'JSON', 'PDO', 'validation', 'architecture', 'projet']
    }
  ]}
];

export const phpLessons = createCourseLessons('php', phpModules);
export const phpCourse = groupLessonsIntoModules('php', 'PHP', phpLessons);
