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
  ]},
  { id: 'py-robust', title: '4. Fichiers, erreurs et modules', lessons: [
    { id: 'py-files', title: 'Lire et écrire des fichiers', level: 'Intermédiaire', duration: '16 min',
      introduction: 'Les programmes réels lisent et écrivent des données. Python utilise open() avec un mode (r, w, a) et un gestionnaire de contexte with pour fermer le fichier automatiquement.',
      explanation: 'with open(...) as f: garantit la fermeture du fichier même en cas d’erreur. Le mode "r" lit, "w" écrase, "a" ajoute à la fin. Pour du texte structuré, on utilise souvent le module json.',
      callout: 'Utilise toujours with open(...) pour éviter les fuites de ressources.',
      syntax: 'with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("Bonjour\\n")',
      lineByLine: 'open ouvre le fichier en écriture UTF-8. with assure la fermeture. f.write écrit le texte.',
      commonMistakes: 'Oublier encoding="utf-8", ou utiliser le mode "w" quand on voulait ajouter avec "a".',
      goodPractice: 'Spécifie l’encodage, utilise pathlib pour les chemins, et préfère json/csv aux formats ad hoc.',
      example: { id: 'py-files', files: { python: 'from pathlib import Path\nimport json\n\np = Path("profil.json")\ndata = {"nom": "Awa", "role": "étudiante"}\np.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")\n\ncharge = json.loads(p.read_text(encoding="utf-8"))\nprint(charge["nom"])\nprint(p.exists())' }, expectedResult: 'Écrit un fichier JSON, le relit et affiche Awa puis True.' },
      exercises: [
        { prompt: 'Ouvre un fichier en écriture avec with open et encoding utf-8.', requiredSnippets: ['with open(', '"w"', 'encoding="utf-8"'], hint: 'Utilise with open(..., "w", encoding="utf-8") as f:', explanation: 'Le gestionnaire de contexte ferme le fichier.' },
        { prompt: 'Lis un fichier JSON avec json.loads ou json.load.', requiredSnippets: ['json', 'load'], hint: 'Importe json.', explanation: 'json.loads parse une chaîne JSON.' },
        { prompt: 'Utilise pathlib.Path pour manipuler un chemin.', requiredSnippets: ['Path'], hint: 'from pathlib import Path', explanation: 'Path offre une API orientée objet pour les chemins.' }
      ], takeaways: ['with open(...) ferme automatiquement les fichiers.', 'Précise toujours encoding="utf-8".', 'json et pathlib simplifient la gestion de données et chemins.'], shortExamples: [
        { title: 'Lire un fichier', code: 'with open("a.txt", encoding="utf-8") as f:\n    print(f.read())', note: 'Lecture sûre.' },
        { title: 'JSON', code: 'import json\nprint(json.dumps({"a": 1}))', note: 'Sérialise en JSON.' }
      ], keywords: ['fichier', 'open', 'with', 'pathlib', 'json', 'encoding']
    },
    { id: 'py-exceptions', title: 'Gérer les erreurs avec try/except', level: 'Intermédiaire', duration: '15 min',
      introduction: 'Les erreurs arrivent : fichier absent, conversion invalide, réseau indisponible. Les exceptions permettent de les gérer proprement sans faire planter tout le programme.',
      explanation: 'try contient le code risqué, except attrape une exception précise, else s’exécute si tout va bien, finally s’exécute toujours. On peut lever une exception avec raise.',
      callout: 'Attrape des exceptions spécifiques, pas except: nu, sauf au niveau le plus haut avec journalisation.',
      syntax: 'try:\n    n = int("abc")\nexcept ValueError as e:\n    print("Entrée invalide")',
      lineByLine: 'int("abc") lève ValueError. except ValueError l’attrape et exécute le bloc de secours.',
      commonMistakes: 'Utiliser except: sans type, ce qui masque des bugs, ou avaler l’erreur sans message utile.',
      goodPractice: 'Attrape l’exception la plus précise, loggue le contexte, et ne cache pas les erreurs silencieusement.',
      example: { id: 'py-exc', files: { python: 'def diviser(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Division par zéro"\n    except TypeError:\n        return "Types invalides"\n\nprint(diviser(10, 2))\nprint(diviser(10, 0))\nprint(diviser("a", 2))' }, expectedResult: 'Affiche 5.0, un message de division par zéro, puis un message de type invalide.' },
      exercises: [
        { prompt: 'Attrape une ValueError lors d’une conversion int().', requiredSnippets: ['try', 'except', 'ValueError'], hint: 'try: int(...) except ValueError: ...', explanation: 'ValueError est levée pour une conversion invalide.' },
        { prompt: 'Utilise finally pour exécuter du code de nettoyage.', requiredSnippets: ['finally'], hint: 'finally s’exécute toujours.', explanation: 'finally est utile pour libérer une ressource.' },
        { prompt: 'Lève une exception avec raise.', requiredSnippets: ['raise'], hint: 'raise ValueError("message")', explanation: 'raise signale une erreur explicite.' }
      ], takeaways: ['try/except gère les erreurs attendues.', 'Attrape des exceptions spécifiques.', 'finally s’exécute dans tous les cas.'], shortExamples: [
        { title: 'try/except', code: 'try:\n    int("x")\nexcept ValueError:\n    print("invalide")', note: 'Gère une conversion invalide.' }
      ], keywords: ['try', 'except', 'finally', 'raise', 'ValueError', 'exception']
    },
    { id: 'py-modules', title: 'Modules, paquets et environnements virtuels', level: 'Intermédiaire', duration: '17 min',
      introduction: 'Un projet Python se structure en modules (.py) et paquets (dossiers). Les dépendances s’isolent dans un environnement virtuel (venv) pour éviter les conflits entre projets.',
      explanation: 'import charge un module. pip installe des paquets. python -m venv .venv crée un environnement isolé. requirements.txt liste les dépendances.',
      callout: 'Un environnement virtuel par projet évite "ça marche sur ma machine" lié aux versions de paquets.',
      syntax: 'python -m venv .venv\n# activer puis\npip install requests\npip freeze > requirements.txt',
      lineByLine: 'venv crée l’environnement. pip install ajoute une dépendance. pip freeze capture les versions.',
      commonMistakes: 'Installer des paquets globalement au lieu d’activer le venv, ou oublier de figer les dépendances.',
      goodPractice: 'Documente l’installation, fige les versions, et sépare le code applicatif des scripts utilitaires.',
      example: { id: 'py-mod', files: { python: '# fichier: utils.py\n# def slug(text):\n#     return text.lower().replace(" ", "-")\n\n# fichier: main.py\n# from utils import slug\n# print(slug("Mon Article"))\n\n# Simulation dans un seul fichier pour l\'exemple:\ndef slug(text):\n    return text.lower().strip().replace(" ", "-")\n\nprint(slug("Mon Article Python"))' }, expectedResult: 'Affiche mon-article-python. En projet réel, la fonction serait dans un module séparé.' },
      exercises: [
        { prompt: 'Importe la fonction sqrt depuis le module math.', requiredSnippets: ['from math import sqrt'], hint: 'from module import nom', explanation: 'Import ciblé depuis math.' },
        { prompt: 'Crée un environnement virtuel nommé .venv.', requiredSnippets: ['python -m venv .venv'], hint: 'Utilise python -m venv', explanation: 'Crée un venv dans .venv.' },
        { prompt: 'Gèle les dépendances dans requirements.txt.', requiredSnippets: ['pip freeze', 'requirements.txt'], hint: 'Redirige la sortie vers requirements.txt', explanation: 'pip freeze > requirements.txt' }
      ], takeaways: ['Les modules structurent le code.', 'venv isole les dépendances par projet.', 'requirements.txt rend l’installation reproductible.'], shortExamples: [
        { title: 'Import', code: 'from datetime import date\nprint(date.today())', note: 'Importe depuis la stdlib.' }
      ], keywords: ['import', 'module', 'paquet', 'venv', 'pip', 'requirements']
    }
  ]},
  { id: 'py-oop', title: '5. Programmation orientée objet', lessons: [
    { id: 'py-oop-basics', title: 'Classes, objets et méthodes', level: 'Intermédiaire', duration: '18 min',
      introduction: 'La programmation orientée objet (POO) organise le code autour d’objets qui regroupent données (attributs) et comportements (méthodes). En Python, on définit une classe avec class.',
      explanation: '__init__ initialise l’objet. self référence l’instance courante. Les méthodes définissent les comportements. L’héritage permet de spécialiser une classe.',
      callout: 'Utilise la POO quand elle clarifie le modèle ; pour des scripts simples, des fonctions suffisent.',
      syntax: 'class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def parler(self):\n        return "..."',
      lineByLine: 'class définit le type. __init__ reçoit self et les paramètres. self.nom stocke l’attribut sur l’instance.',
      commonMistakes: 'Oublier self dans la signature de méthode ou confondre attribut de classe et d’instance.',
      goodPractice: 'Garde les classes petites, nomme clairement les responsabilités, et préfère la composition quand l’héritage devient complexe.',
      example: { id: 'py-oop', files: { python: 'class Compte:\n    def __init__(self, titulaire, solde=0):\n        self.titulaire = titulaire\n        self.solde = solde\n\n    def deposer(self, montant):\n        self.solde += montant\n        return self.solde\n\n    def retirer(self, montant):\n        if montant > self.solde:\n            raise ValueError("Solde insuffisant")\n        self.solde -= montant\n        return self.solde\n\nc = Compte("Awa", 1000)\nc.deposer(500)\nprint(c.titulaire, c.solde)\ntry:\n    c.retirer(5000)\nexcept ValueError as e:\n    print(e)' }, expectedResult: 'Affiche Awa 1500 puis Solde insuffisant.' },
      exercises: [
        { prompt: 'Définis une classe Personne avec __init__ prenant nom.', requiredSnippets: ['class Personne', 'def __init__', 'self', 'nom'], hint: 'class Personne: def __init__(self, nom): ...', explanation: '__init__ initialise l’instance.' },
        { prompt: 'Ajoute une méthode qui utilise self.', requiredSnippets: ['def ', 'self'], hint: 'Les méthodes prennent self.', explanation: 'self référence l’instance.' },
        { prompt: 'Crée une instance de la classe.', requiredSnippets: ['Personne(', ')'], hint: 'Appelle la classe comme une fonction.', explanation: 'p = Personne("Awa")' }
      ], takeaways: ['class définit un type d’objet.', '__init__ initialise l’état.', 'self référence l’instance courante.'], shortExamples: [
        { title: 'Classe simple', code: 'class Chien:\n    def __init__(self, nom):\n        self.nom = nom', note: 'Attribut d’instance.' }
      ], keywords: ['class', 'self', '__init__', 'méthode', 'attribut', 'héritage', 'POO']
    },
    { id: 'py-dataclasses', title: 'Dataclasses, propriétés et bonnes pratiques', level: 'Avancé', duration: '16 min',
      introduction: 'Python offre des outils pour réduire le code répétitif : @dataclass génère __init__, __repr__ et autres. Les @property permettent de contrôler l’accès aux attributs.',
      explanation: 'Les dataclasses sont idéales pour les objets de données. Les propriétés exposent une interface propre tout en validant ou calculant des valeurs.',
      callout: 'Privilégie dataclass pour les structures de données, et des classes classiques quand le comportement domine.',
      syntax: 'from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: float\n    y: float',
      lineByLine: '@dataclass génère automatiquement les méthodes de base. Les annotations de type déclarent les champs.',
      commonMistakes: 'Utiliser des objets mutables comme valeurs par défaut sans field(default_factory=...).',
      goodPractice: 'Ajoute des types, valide les invariants, et garde les objets immuables (frozen=True) quand c’est possible.',
      example: { id: 'py-dc', files: { python: 'from dataclasses import dataclass\n\n@dataclass\nclass Produit:\n    nom: str\n    prix: float\n    quantite: int = 0\n\n    @property\n    def total(self):\n        return self.prix * self.quantite\n\np = Produit("Cahier", 500, 3)\nprint(p)\nprint(p.total)' }, expectedResult: 'Affiche la représentation du produit puis 1500.' },
      exercises: [
        { prompt: 'Crée une dataclass avec @dataclass.', requiredSnippets: ['@dataclass', 'class'], hint: 'Importe dataclass depuis dataclasses.', explanation: '@dataclass génère le boilerplate.' },
        { prompt: 'Définis une propriété avec @property.', requiredSnippets: ['@property', 'def'], hint: 'Décore une méthode avec @property.', explanation: '@property expose un calcul comme attribut.' },
        { prompt: 'Ajoute une annotation de type à un champ.', requiredSnippets: [':'], hint: 'nom: str', explanation: 'Les dataclasses utilisent les annotations.' }
      ], takeaways: ['@dataclass réduit le code répétitif.', '@property contrôle l’accès aux attributs.', 'Les types rendent les classes plus claires.'], shortExamples: [
        { title: 'Dataclass', code: '@dataclass\nclass User:\n    nom: str', note: 'Génère __init__ et __repr__.' }
      ], keywords: ['dataclass', 'property', 'type hints', 'frozen', 'POO']
    }
  ]},
  { id: 'py-project', title: '6. Projet pratique', lessons: [
    { id: 'py-mini-project', title: 'Mini-projet : gestionnaire de tâches en CLI', level: 'Avancé', duration: '22 min',
      introduction: 'Ce mini-projet combine fonctions, fichiers JSON, exceptions et structure de module. Tu vas construire un gestionnaire de tâches simple en ligne de commande.',
      explanation: 'On stocke les tâches dans un fichier JSON. Chaque commande (ajouter, lister, terminer) est une fonction. Le bloc main gère les arguments et les erreurs.',
      callout: 'Un bon mini-projet est petit, terminé, testé, et facile à expliquer.',
      syntax: 'python tasks.py add "Lire la doc"\npython tasks.py list',
      lineByLine: 'Le fichier JSON persiste les données. Les fonctions isolent la logique. La CLI relie les commandes utilisateur aux fonctions.',
      commonMistakes: 'Tout mettre dans un seul bloc sans fonctions, ou ne pas gérer le cas où le fichier n’existe pas.',
      goodPractice: 'Sépare chargement, logique métier et interface CLI. Gère les erreurs et écris des messages clairs.',
      example: { id: 'py-project', files: { python: 'import json\nfrom pathlib import Path\n\nDB = Path("tasks.json")\n\ndef load():\n    if not DB.exists():\n        return []\n    return json.loads(DB.read_text(encoding="utf-8"))\n\ndef save(tasks):\n    DB.write_text(json.dumps(tasks, ensure_ascii=False, indent=2), encoding="utf-8")\n\ndef add(title):\n    tasks = load()\n    tasks.append({"title": title, "done": False})\n    save(tasks)\n    return tasks\n\ndef list_tasks():\n    return load()\n\nadd("Apprendre Python")\nadd("Écrire des tests")\nfor i, t in enumerate(list_tasks(), 1):\n    status = "x" if t["done"] else " "\n    print(f"[{status}] {i}. {t[\'title\']}")' }, expectedResult: 'Affiche deux tâches non terminées chargées depuis tasks.json.' },
      exercises: [
        { prompt: 'Charge les tâches depuis un fichier JSON avec gestion du fichier manquant.', requiredSnippets: ['json.loads', 'exists'], hint: 'Vérifie DB.exists() avant de lire.', explanation: 'Gère le cas du premier lancement.' },
        { prompt: 'Sauvegarde les tâches avec json.dumps et encoding utf-8.', requiredSnippets: ['json.dumps', 'write_text', 'utf-8'], hint: 'Sérialise puis écris.', explanation: 'Persiste les données.' },
        { prompt: 'Ajoute une tâche sous forme de dictionnaire avec title et done.', requiredSnippets: ['append', 'title', 'done'], hint: 'tasks.append({"title": ..., "done": False})', explanation: 'Structure simple et claire.' }
      ], takeaways: ['Un mini-projet combine plusieurs notions.', 'Sépare persistance, logique et interface.', 'Gère les cas limites dès le départ.'], shortExamples: [
        { title: 'Pattern CLI', code: 'if cmd == "add":\n    add(arg)', note: 'Route une commande vers une fonction.' }
      ], keywords: ['projet', 'CLI', 'json', 'fichier', 'fonctions', 'architecture']
    },
    { id: 'py-testing', title: 'Tests et qualité avec pytest', level: 'Avancé', duration: '16 min',
      introduction: 'Les tests automatisés vérifient que ton code se comporte comme prévu. pytest est l’outil le plus courant en Python pour écrire des tests simples et lisibles.',
      explanation: 'Un test est une fonction qui commence par test_ et utilise assert. pytest découvre et exécute ces tests. Les fixtures préparent des données réutilisables.',
      callout: 'Teste le comportement, pas l’implémentation interne fragile.',
      syntax: 'def test_addition():\n    assert 1 + 1 == 2',
      lineByLine: 'pytest exécute test_addition. Si l’assertion est fausse, le test échoue avec un message clair.',
      commonMistakes: 'Écrire des tests qui dépendent de l’ordre, du temps réel, ou d’un état global non contrôlé.',
      goodPractice: 'Garde les tests rapides, isolés, et nomme-les selon le comportement attendu.',
      example: { id: 'py-test', files: { python: 'def total(prix, quantite=1):\n    if quantite < 0:\n        raise ValueError("quantite invalide")\n    return prix * quantite\n\n# Tests (style pytest)\ndef test_total_simple():\n    assert total(500, 2) == 1000\n\ndef test_total_default():\n    assert total(500) == 500\n\ndef test_total_invalid():\n    try:\n        total(500, -1)\n        assert False, "devait lever"\n    except ValueError:\n        assert True\n\n# exécution simple\nfor t in [test_total_simple, test_total_default, test_total_invalid]:\n    t()\nprint("ok")' }, expectedResult: 'Tous les tests passent et affichent ok.' },
      exercises: [
        { prompt: 'Écris une fonction de test qui commence par test_.', requiredSnippets: ['def test_'], hint: 'pytest découvre les fonctions test_.', explanation: 'Convention de nommage pytest.' },
        { prompt: 'Utilise assert pour vérifier un résultat.', requiredSnippets: ['assert'], hint: 'assert valeur == attendu', explanation: 'assert vérifie une condition.' },
        { prompt: 'Vérifie qu’une erreur est levée pour un cas invalide.', requiredSnippets: ['ValueError'], hint: 'Utilise try/except ou pytest.raises.', explanation: 'On teste aussi les cas d’erreur.' }
      ], takeaways: ['pytest rend les tests simples à écrire.', 'Nomme les tests par comportement attendu.', 'Teste les cas normaux et les cas d’erreur.'], shortExamples: [
        { title: 'Test simple', code: 'def test_len():\n    assert len([1,2]) == 2', note: 'Assertion directe.' }
      ], keywords: ['pytest', 'test', 'assert', 'fixture', 'qualité']
    }
  ]}
];

export const pythonLessons = createCourseLessons('python', pythonModules);
export const pythonCourse = groupLessonsIntoModules('python', 'Python', pythonLessons);
