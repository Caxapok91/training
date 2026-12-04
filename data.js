/* ============================================================
   eCourier Exam Trainer — content
   OxfordAQA International GCSE Computer Science 9210/1
   Questions are in English (exam language); explanations in Russian.
   ============================================================ */

const THEORY = [
  {
    id: "t01",
    cat: "Скелет",
    level: "easy",
    q: "What is the name of the class in the skeleton program?",
    options: ["playerData", "Player", "player", "dataPlayer"],
    answer: 0,
    exp: "Класс объявлен как `class playerData():`. Он описывает одного игрока и его атрибуты."
  },
  {
    id: "t02",
    cat: "Скелет",
    level: "easy",
    q: "What is the initial value of a player's balance?",
    options: ["0", "30", "50", "100"],
    answer: 2,
    exp: "В конструкторе `__init__` стоит `self.balance = 50`. При старте игры баланс также сбрасывается в 50."
  },
  {
    id: "t03",
    cat: "Скелет",
    level: "easy",
    q: "What is the initial value of a player's fuel?",
    options: ["0", "30", "50", "100"],
    answer: 1,
    exp: "`self.fuel = 30`. Важно: в скелете топливо только отображается и сбрасывается, но нигде не расходуется."
  },
  {
    id: "t04",
    cat: "Скелет",
    level: "easy",
    q: "What does the bid attribute store before a player has bid?",
    options: ["0", "-1", "50", "None"],
    answer: 1,
    exp: "`-1` — это sentinel-значение (маркер). Оно показывает, что игрок ещё не сделал ставку."
  },
  {
    id: "t05",
    cat: "Данные",
    level: "easy",
    q: "Which data structure is used to store the street locations?",
    options: ["dictionary", "list", "tuple", "set"],
    answer: 1,
    exp: "`places` — это список (list) строк: `[\"Gym\", \"Cafe\", ...]`. Порядок элементов задаёт порядок домов на улице."
  },
  {
    id: "t06",
    cat: "Скелет",
    level: "easy",
    q: "How many players are created when the program starts?",
    options: ["1", "2", "3", "7"],
    answer: 1,
    exp: "В `main()` создаются два объекта: `playerData(0)` и `playerData(len(places) - 1)`."
  },
  {
    id: "t07",
    cat: "Скелет",
    level: "easy",
    q: "Where is Player 1 at the start of the game?",
    options: ["Gym", "Cafe", "School", "Market"],
    answer: 0,
    exp: "Player 1 создаётся с позицией `0`, а `places[0]` — это `\"Gym\"`."
  },
  {
    id: "t08",
    cat: "Скелет",
    level: "easy",
    q: "Where is Player 2 at the start of the game?",
    options: ["Gym", "Office", "Market", "School"],
    answer: 3,
    exp: "Player 2 создаётся с позицией `len(places) - 1`, то есть на последнем месте — `\"School\"`."
  },
  {
    id: "t09",
    cat: "Скелет",
    level: "easy",
    q: "What balance must a player reach to win the game?",
    options: ["50", "80", "100", "150"],
    answer: 2,
    exp: "В `playGame()` задано `winningBalance = 100`, и победа проверяется условием `balance >= 100`."
  },
  {
    id: "t10",
    cat: "Скелет",
    level: "easy",
    q: "Which function draws the street and the players?",
    options: ["drawStreet", "displayStatus", "getPickUpLocation", "processBids"],
    answer: 0,
    exp: "`drawStreet(places, players)` выводит схему улицы, отмечая номерами игроков на их позициях."
  },
  {
    id: "t11",
    cat: "Скелет",
    level: "easy",
    q: "Which function asks every player for a bid?",
    options: ["collectBids", "processBids", "addPlayer", "playGame"],
    answer: 0,
    exp: "`collectBids` сбрасывает старые ставки и в случайном порядке запрашивает новую ставку у каждого игрока."
  },
  {
    id: "t12",
    cat: "Скелет",
    level: "easy",
    q: "Which function works out the winning bid and updates the winner?",
    options: ["processBids", "collectBids", "displayStatus", "getDropOffLocation"],
    answer: 0,
    exp: "`processBids` находит минимальную ставку, считает стоимость поездки, меняет баланс и позицию победителя."
  },
  {
    id: "t13",
    cat: "Скелет",
    level: "easy",
    q: "What is the purpose of getDropOffLocation?",
    options: [
      "return a random place different from the pick-up",
      "return the nearest place",
      "return the player's position",
      "return the most expensive place"
    ],
    answer: 0,
    exp: "Функция повторяет `random`, пока не получит место, не совпадающее с `start` (точкой pick-up)."
  },
  {
    id: "t14",
    cat: "Скелет",
    level: "easy",
    q: "What does the value -1 in bid represent?",
    options: [
      "a player has not bid yet",
      "a player has passed",
      "a bid of one coin",
      "the player has no money"
    ],
    answer: 0,
    exp: "Значение `-1` используется как маркер «ставка ещё не сделана», а не как настоящая ставка."
  },
  {
    id: "t15",
    cat: "Алгоритмы",
    level: "easy",
    q: "How is the winning bid chosen?",
    options: ["highest bid", "lowest bid", "first bid", "random bid"],
    answer: 1,
    exp: "Побеждает игрок с минимальной ставкой: `if players[p].bid < winningBid`. Ставка — это сумма, которую игрок хочет получить за работу."
  },
  {
    id: "t16",
    cat: "Алгоритмы",
    level: "medium",
    q: "What is the cost of a job made from?",
    options: [
      "fuel used only",
      "distance to pick-up + distance from pick-up to drop-off",
      "distance from player to drop-off only",
      "the player's bid"
    ],
    answer: 1,
    exp: "`cost = distanceToPickup + distanceBetweenLocations`. Сначала игрок едет к посылке, затем — к месту доставки."
  },
  {
    id: "t17",
    cat: "Скелет",
    level: "easy",
    q: "After winning a job, what happens to the winner's position?",
    options: [
      "it stays the same",
      "it becomes the pick-up index",
      "it becomes the drop-off index",
      "it becomes 0"
    ],
    answer: 2,
    exp: "`players[winningIndex].position = places.index(dropOff)` — победитель заканчивает поездку в точке drop-off."
  },
  {
    id: "t18",
    cat: "Скелет",
    level: "medium",
    q: "What happens to the winner's balance?",
    options: [
      "increases by the bid",
      "increases by bid minus cost",
      "decreases by the bid",
      "stays the same"
    ],
    answer: 1,
    exp: "`balance = balance + bid - cost`. Игрок получает свою ставку, но платит за пройденное расстояние."
  },
  {
    id: "t19",
    cat: "Отладка",
    level: "medium",
    q: "Which attribute is displayed but never changed during normal play in the skeleton?",
    options: ["balance", "bid", "fuel", "position"],
    answer: 2,
    exp: "`fuel` выводится в `displayStatus` и сбрасывается в 30, но ни одна функция его не уменьшает. Это очевидное место для доработки."
  },
  {
    id: "t20",
    cat: "Основы",
    level: "medium",
    q: "What is the purpose of `if __name__ == \"__main__\":`?",
    options: [
      "run main only when the file is executed directly",
      "define the main function",
      "import the random module",
      "stop the program"
    ],
    answer: 0,
    exp: "Условие позволяет запускать `main()` при прямом запуске файла, но не при импорте этого файла как модуля."
  },
  {
    id: "t21",
    cat: "Основы",
    level: "medium",
    q: "What is `__init__` in the class?",
    options: [
      "a constructor called when an object is created",
      "a method that prints the object",
      "the main program",
      "a random function"
    ],
    answer: 0,
    exp: "`__init__` — конструктор. Он автоматически выполняется при создании объекта `playerData(...)` и задаёт начальные значения атрибутов."
  },
  {
    id: "t22",
    cat: "Основы",
    level: "medium",
    q: "What does `self` refer to?",
    options: ["the current object", "the class name", "the main function", "the list of players"],
    answer: 0,
    exp: "`self` — ссылка на конкретный объект, для которого вызван метод. Через `self` задаются и читаются его атрибуты."
  },
  {
    id: "t23",
    cat: "Алгоритмы",
    level: "easy",
    q: "What does `abs(a - b)` return?",
    options: [
      "the distance between a and b",
      "a minus b always",
      "a random number",
      "the larger of a and b"
    ],
    answer: 0,
    exp: "`abs()` возвращает модуль числа. Поэтому `abs(a - b)` — расстояние между двумя позициями на числовой прямой."
  },
  {
    id: "t24",
    cat: "Данные",
    level: "easy",
    q: "What does `places.index(pickUp)` return?",
    options: [
      "the name of the place",
      "the position (index) of the place in the list",
      "the distance to the place",
      "a random place"
    ],
    answer: 1,
    exp: "`index()` возвращает индекс первого элемента с таким значением. Например, `places.index(\"Cafe\")` вернёт `1`."
  },
  {
    id: "t25",
    cat: "Алгоритмы",
    level: "medium",
    q: "Why are all bids reset to -1 at the start of collectBids?",
    options: [
      "to stop old bids being used in the new round",
      "to give every player 1 coin",
      "to make the game shorter",
      "to choose the winner"
    ],
    answer: 0,
    exp: "Старые ставки не должны участвовать в новом раунде. Сброс также позволяет определять, кто уже сделал ставку."
  },
  {
    id: "t26",
    cat: "Алгоритмы",
    level: "medium",
    q: "What does the variable bidCount count?",
    options: [
      "the number of players who have bid",
      "the value of the highest bid",
      "the number of rounds",
      "the player's balance"
    ],
    answer: 0,
    exp: "`bidCount` увеличивается только после успешного ввода ставки. Цикл заканчивается, когда все игроки сделали по одной ставке."
  },
  {
    id: "t27",
    cat: "Алгоритмы",
    level: "medium",
    q: "Why does collectBids choose a random bidder each time?",
    options: [
      "so the bidding order is not fixed / fair",
      "to make bids lower",
      "to skip some players",
      "to choose the winner"
    ],
    answer: 0,
    exp: "Случайный порядок делает сбор ставок менее предсказуемым. При этом каждый игрок всё равно должен сделать ровно одну ставку."
  },
  {
    id: "t28",
    cat: "Отладка",
    level: "medium",
    q: "What is a likely result of entering `abc` when asked for a bid?",
    options: [
      "the program crashes with a ValueError",
      "the bid becomes 0",
      "the player wins",
      "the bid is ignored"
    ],
    answer: 0,
    exp: "`int(\"abc\")` вызывает `ValueError`, потому что строку нельзя преобразовать в целое число. В скелете нет обработки этой ошибки."
  },
  {
    id: "t29",
    cat: "Отладка",
    level: "hard",
    q: "What happens if a player enters a negative bid?",
    options: [
      "it is accepted and may win",
      "it is automatically changed to 0",
      "the program rejects it",
      "the player is removed"
    ],
    answer: 0,
    exp: "Проверки нет, поэтому отрицательная ставка принимается. Она может оказаться минимальной и победить, а баланс изменится по формуле `balance + bid - cost`."
  },
  {
    id: "t30",
    cat: "Отладка",
    level: "medium",
    q: "What problem occurs in addPlace if there is only one player?",
    options: [
      "IndexError because players[1] does not exist",
      "nothing happens",
      "the place is not added",
      "the game ends"
    ],
    answer: 0,
    exp: "В `addPlace` есть строка `players[1].position = ...`. Если в списке только один игрок, индекса `1` не существует — возникает `IndexError`."
  },
  {
    id: "t31",
    cat: "Скелет",
    level: "medium",
    q: "What does addPlace currently do to Player 2?",
    options: [
      "moves Player 2 to the new place",
      "gives Player 2 fuel",
      "adds 10 to Player 2's balance",
      "removes Player 2"
    ],
    answer: 0,
    exp: "После добавления места выполняется `players[1].position = len(places) - 1`, поэтому именно второй игрок перемещается в новое место."
  },
  {
    id: "t32",
    cat: "Данные",
    level: "hard",
    q: "What happens if two places have the same name?",
    options: [
      "index() returns the first match, so distances may be wrong",
      "the program always crashes",
      "the duplicate is automatically removed",
      "the game restarts"
    ],
    answer: 0,
    exp: "`list.index()` возвращает только первое вхождение. При дубликатах расчёт расстояния может использовать не то место."
  },
  {
    id: "t33",
    cat: "Алгоритмы",
    level: "hard",
    q: "If two players make the same lowest bid, who wins?",
    options: [
      "the player with the lower index (encountered first)",
      "the player with the higher index",
      "the player with more fuel",
      "nobody"
    ],
    answer: 0,
    exp: "Сравнение строгое: `if players[p].bid < winningBid`. При равных ставках текущий победитель не заменяется, поэтому остаётся игрок с меньшим индексом."
  },
  {
    id: "t34",
    cat: "Скелет",
    level: "easy",
    q: "What is the output of displayStatus for a player with balance 50 and fuel 30?",
    options: [
      "Player 1 - Balance: 50 - Fuel: 30",
      "Player 1: 50 30",
      "Balance = 50, Fuel = 30",
      "Player 50 - Fuel 30"
    ],
    answer: 0,
    exp: "Формат задан f-строкой: `f\"Player {p + 1} - Balance: {players[p].balance} - Fuel: {players[p].fuel}\"`."
  },
  {
    id: "t35",
    cat: "Алгоритмы",
    level: "medium",
    q: "What does `random.randint(0, len(places) - 1)` guarantee?",
    options: [
      "a valid index for the places list",
      "a number greater than len(places)",
      "a float",
      "a place name"
    ],
    answer: 0,
    exp: "`randint(a, b)` включает обе границы. Для списка из 7 элементов диапазон 0–6 даёт корректный индекс."
  },
  {
    id: "t36",
    cat: "Данные",
    level: "medium",
    q: "What would `random.choice(places)` do compared with the code in getPickUpLocation?",
    options: [
      "return a random place directly",
      "return an index",
      "return two places",
      "cause an error"
    ],
    answer: 0,
    exp: "`random.choice(list)` сразу возвращает случайный элемент списка. Это более короткая альтернатива выбору случайного индекса."
  },
  {
    id: "t37",
    cat: "Скелет",
    level: "easy",
    q: "Why does drawStreet avoid printing a vertical bar after the last place?",
    options: [
      "to show the end of the street / correct display",
      "to save memory",
      "because the last place is special",
      "to hide a player"
    ],
    answer: 0,
    exp: "Условие `if place < len(places) - 1` не даёт вывести лишний разделитель после последнего дома."
  },
  {
    id: "t38",
    cat: "Алгоритмы",
    level: "easy",
    q: "Which check decides that the game has been won?",
    options: [
      "players[p].balance >= winningBalance",
      "players[p].fuel >= winningBalance",
      "players[p].bid >= winningBalance",
      "players[p].position >= winningBalance"
    ],
    answer: 0,
    exp: "Победа определяется по балансу: `if players[p].balance >= winningBalance`."
  },
  {
    id: "t39",
    cat: "Данные",
    level: "easy",
    q: "What does `len(players)` return?",
    options: [
      "the number of players",
      "the balance of the first player",
      "the number of places",
      "the highest bid"
    ],
    answer: 0,
    exp: "`len()` возвращает количество элементов в списке. Для `players` — число игроков."
  },
  {
    id: "t40",
    cat: "Скелет",
    level: "easy",
    q: "What is printed by `print(f\"Player {winningIndex + 1} wins the job\")` if winningIndex is 0?",
    options: [
      "Player 1 wins the job",
      "Player 0 wins the job",
      "Player 2 wins the job",
      "winningIndex wins the job"
    ],
    answer: 0,
    exp: "Индексы в Python начинаются с 0, поэтому для вывода человеческого номера используется `winningIndex + 1`."
  },
  {
    id: "t41",
    cat: "Основы",
    level: "easy",
    q: "Which of these is a Boolean value?",
    options: ["True", "\"True\"", "1", "0.5"],
    answer: 0,
    exp: "Boolean принимает только `True` или `False`. `\"True\"` — строка, `1` — целое число."
  },
  {
    id: "t42",
    cat: "Основы",
    level: "easy",
    q: "Which construct is best when code must repeat a known number of times?",
    options: ["for loop", "if statement", "function", "assignment"],
    answer: 0,
    exp: "`for` удобен, когда количество повторений известно (например, для каждого игрока в списке)."
  },
  {
    id: "t43",
    cat: "Основы",
    level: "medium",
    q: "Which loop is best when the number of repetitions is not known in advance?",
    options: ["while loop", "for loop", "if statement", "list"],
    answer: 0,
    exp: "`while` повторяется, пока условие истинно. В скелете так собираются ставки: заранее неизвестно, сколько раз придётся выбрать случайного игрока."
  },
  {
    id: "t44",
    cat: "Основы",
    level: "medium",
    q: "What is a parameter?",
    options: [
      "a value passed into a function",
      "a variable that never changes",
      "a type of loop",
      "an error"
    ],
    answer: 0,
    exp: "Параметр — переменная в заголовке функции, которая получает значение аргумента при вызове. Например, `places` и `players` в `drawStreet(places, players)`."
  },
  {
    id: "t45",
    cat: "Основы",
    level: "medium",
    q: "What is the difference between a function and a procedure?",
    options: [
      "a function returns a value; a procedure does not",
      "a procedure is faster",
      "a function cannot take parameters",
      "there is no difference"
    ],
    answer: 0,
    exp: "В общем смысле функция возвращает результат через `return`, а процедура просто выполняет действия. В Python формально всё функции, но на экзамене это различие важно."
  },
  {
    id: "t46",
    cat: "Отладка",
    level: "easy",
    q: "What is a syntax error?",
    options: [
      "code that breaks the rules of the language",
      "code that runs but gives a wrong answer",
      "a logic error",
      "a runtime error"
    ],
    answer: 0,
    exp: "Синтаксическая ошибка не даёт программе даже запуститься: например, пропущена скобка или двоеточие."
  },
  {
    id: "t47",
    cat: "Отладка",
    level: "medium",
    q: "What is a logic error?",
    options: [
      "code runs but produces the wrong result",
      "code cannot be parsed",
      "the program crashes",
      "a missing file"
    ],
    answer: 0,
    exp: "Логическая ошибка не вызывает падения, но результат неверный. Пример — неверная формула стоимости или неверное условие победы."
  },
  {
    id: "t48",
    cat: "Отладка",
    level: "medium",
    q: "What is validation?",
    options: [
      "checking input is sensible/allowed before use",
      "checking the program is fast",
      "removing all errors",
      "testing by the user"
    ],
    answer: 0,
    exp: "Валидация проверяет входные данные: например, что ставка — целое число от 1 до 100, а не текст или отрицательное число."
  },
  {
    id: "t49",
    cat: "Отладка",
    level: "medium",
    q: "A valid bid must be from 1 to 100 inclusive. Which is a valid boundary test value?",
    options: ["1", "0", "50", "101"],
    answer: 0,
    exp: "Граничные значения — это 1 и 100. Значения 0 и 101 должны быть отклонены. 50 — обычное (normal) значение, а не граничное."
  },
  {
    id: "t50",
    cat: "Отладка",
    level: "easy",
    q: "What is a trace table used for?",
    options: [
      "recording variable values step by step",
      "storing player names",
      "drawing the street",
      "saving the game"
    ],
    answer: 0,
    exp: "Трассировочная таблица помогает вручную выполнить алгоритм и увидеть, как меняются переменные на каждом шаге."
  }
];

const CODE_QUESTIONS = [
  {
    id: "c01",
    cat: "Вывод",
    level: "easy",
    q: "What is the output of this code?",
    code: String.raw`places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
print(places.index("Station"))
print(len(places))`,
    options: ["4 then 7", "5 then 7", "4 then 6", "5 then 6"],
    answer: 0,
    exp: "`\"Station\"` стоит на индексе 4 (Gym=0, Cafe=1, Office=2, Garage=3, Station=4). В списке 7 элементов."
  },
  {
    id: "c02",
    cat: "Класс",
    level: "easy",
    q: "What is printed?",
    code: String.raw`p = playerData(2)
print(p.balance, p.fuel, p.bid)`,
    options: ["50 30 -1", "30 50 -1", "50 -1 30", "0 30 50"],
    answer: 0,
    exp: "Конструктор задаёт `balance = 50`, `fuel = 30`, `bid = -1`. `position` не выводится."
  },
  {
    id: "c03",
    cat: "Расстояние",
    level: "easy",
    q: "What is printed?",
    code: String.raw`p1 = playerData(0)
p2 = playerData(6)
print(abs(p1.position - 5))
print(abs(p2.position - 5))`,
    options: ["5 then 1", "1 then 5", "5 then 5", "6 then 5"],
    answer: 0,
    exp: "`abs(0 - 5) = 5`, `abs(6 - 5) = 1`. Это расстояния от Gym и School до Market (индекс 5)."
  },
  {
    id: "c04",
    cat: "processBids",
    level: "medium",
    q: "What is printed by the final line?",
    code: String.raw`places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
players = [playerData(0), playerData(6)]
players[0].bid = 8
players[1].bid = 5
processBids(places, players, "Office", "Market")
print(players[1].balance)`,
    options: ["46", "48", "51", "55"],
    answer: 1,
    exp: "Побеждает Player 2 (ставка 5). Pick-up Office = 2, drop-off Market = 5. Стоимость: `abs(6-2) + abs(2-5) = 4 + 3 = 7`. Баланс: `50 + 5 - 7 = 48`."
  },
  {
    id: "c05",
    cat: "processBids",
    level: "medium",
    q: "What is printed?",
    code: String.raw`places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
players = [playerData(0), playerData(6)]
players[0].bid = 10
players[1].bid = 12
processBids(places, players, "Cafe", "Office")
print(players[0].balance)`,
    options: ["48", "50", "58", "62"],
    answer: 2,
    exp: "Побеждает Player 1 (ставка 10). Cafe = 1, Office = 2. Стоимость: `abs(0-1) + abs(1-2) = 1 + 1 = 2`. Баланс: `50 + 10 - 2 = 58`."
  },
  {
    id: "c06",
    cat: "processBids",
    level: "medium",
    q: "Both players bid 6. Which player wins the job?",
    code: String.raw`places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
players = [playerData(0), playerData(6)]
players[0].bid = 6
players[1].bid = 6
processBids(places, players, "Office", "Market")`,
    options: ["Player 1", "Player 2", "Both players", "Nobody"],
    answer: 0,
    exp: "Сравнение строгое (`<`). При равных ставках `winningBid` не обновляется, поэтому остаётся Player 1 — игрок с меньшим индексом."
  },
  {
    id: "c07",
    cat: "collectBids",
    level: "medium",
    q: "Which statement about collectBids is true?",
    code: String.raw`while bidCount < len(players):
    bidder = random.randint(0, len(players) - 1)
    if players[bidder].bid == -1:
        players[bidder].bid = int(input(...))
        bidCount = bidCount + 1`,
    options: [
      "Each player is asked exactly once, in a random order",
      "Players are always asked in order 1, 2, 3...",
      "A player can be asked twice in the same round",
      "The loop never ends because bidCount is not changed"
    ],
    answer: 0,
    exp: "Случайно выбирается игрок; если он ещё не делал ставку, она запрашивается и `bidCount` увеличивается. В итоге каждый получает ровно один запрос."
  },
  {
    id: "c08",
    cat: "Ошибки",
    level: "medium",
    q: "There is only one player. What happens when addPlace runs?",
    code: String.raw`places = ["Gym", "Cafe", "Office"]
players = [playerData(0)]
addPlace(places, players)   # user enters "Park"`,
    options: [
      "IndexError: list index out of range",
      "Park is added normally",
      "The game restarts",
      "Player 1 is removed"
    ],
    answer: 0,
    exp: "`addPlace` обращается к `players[1]`, но в списке только один элемент с индексом 0. Возникает `IndexError`."
  },
  {
    id: "c09",
    cat: "addPlace",
    level: "medium",
    q: "What is printed?",
    code: String.raw`places = ["Gym", "Cafe", "Office"]
players = [playerData(0), playerData(2)]
addPlace(places, players)   # user enters "Park"
print(players[0].position, players[1].position, len(places))`,
    options: ["0 3 4", "0 2 4", "0 3 3", "3 3 4"],
    answer: 0,
    exp: "Player 1 остаётся на 0. `addPlace` добавляет Park и перемещает Player 2 на `len(places) - 1 = 3`. Длина списка становится 4."
  },
  {
    id: "c10",
    cat: "drawStreet",
    level: "easy",
    q: "How many vertical bar lines (`|`) are printed for 7 places?",
    code: String.raw`for place in range(len(places)):
    print(places[place])
    if place < len(places) - 1:
        print("       |")`,
    options: ["5", "6", "7", "8"],
    answer: 1,
    exp: "Полоска печатается после каждого места, кроме последнего: 7 − 1 = 6."
  },
  {
    id: "c11",
    cat: "processBids",
    level: "medium",
    q: "Why does the loop start at `range(1, len(players))`?",
    code: String.raw`winningBid = players[0].bid
winningIndex = 0
for p in range(1, len(players)):
    if players[p].bid < winningBid:
        winningBid = players[p].bid
        winningIndex = p`,
    options: [
      "Player 0's bid is already the initial winning bid",
      "Player 0 is not allowed to win",
      "The loop must skip the last player",
      "range() cannot start at 0"
    ],
    answer: 0,
    exp: "Ставка первого игрока используется как начальное значение. Остальных игроков нужно сравнить с ним, поэтому цикл начинается с индекса 1."
  },
  {
    id: "c12",
    cat: "Вывод",
    level: "easy",
    q: "What is printed?",
    code: String.raw`winningIndex = 1
print(f"Player {winningIndex + 1} wins the job")`,
    options: ["Player 1 wins the job", "Player 2 wins the job", "Player 3 wins the job", "Player winningIndex wins the job"],
    answer: 1,
    exp: "`winningIndex + 1` равно 2, поэтому выводится `Player 2 wins the job`."
  },
  {
    id: "c13",
    cat: "Формулы",
    level: "easy",
    q: "What is printed?",
    code: String.raw`balance = 50
bid = 12
cost = 7
balance = balance + bid - cost
print(balance)`,
    options: ["45", "50", "55", "69"],
    answer: 2,
    exp: "`50 + 12 - 7 = 55`. Игрок получает ставку 12 и платит стоимость 7."
  },
  {
    id: "c14",
    cat: "random",
    level: "easy",
    q: "Which statement about `random.randint(0, 6)` is true?",
    options: [
      "Both 0 and 6 are possible",
      "Only values 1 to 5 are possible",
      "7 is possible",
      "Only 6 is possible"
    ],
    answer: 0,
    exp: "`randint(a, b)` включает обе границы, поэтому возможны все целые числа от 0 до 6 включительно."
  },
  {
    id: "c15",
    cat: "Ошибки",
    level: "hard",
    q: "What happens if getDropOffLocation is called when there is only one place?",
    code: String.raw`places = ["Gym"]
start = "Gym"
result = getDropOffLocation(places, start)`,
    options: [
      "The while loop never ends",
      "It returns Gym",
      "It returns an empty string",
      "It raises a ValueError"
    ],
    answer: 0,
    exp: "Функция ищет место, не равное `start`, но другого места нет. Условие `while place == start` всегда истинно — бесконечный цикл."
  },
  {
    id: "c16",
    cat: "Вывод",
    level: "medium",
    q: "What is printed?",
    code: String.raw`players = [playerData(0), playerData(0)]
for p in range(len(players)):
    if players[p].position == 0:
        print(p + 1)`,
    options: ["1 then 2", "0 then 1", "2 then 1", "Nothing"],
    answer: 0,
    exp: "Оба игрока стоят на позиции 0. Цикл выводит `p + 1` для каждого: сначала 1, затем 2."
  },
  {
    id: "c17",
    cat: "Класс",
    level: "easy",
    q: "What is printed?",
    code: String.raw`p = playerData(4)
p.position = p.position - 2
print(p.position)`,
    options: ["2", "4", "6", "-2"],
    answer: 0,
    exp: "Начальная позиция 4, затем `4 - 2 = 2`."
  },
  {
    id: "c18",
    cat: "Расстояние",
    level: "easy",
    q: "What is printed?",
    code: String.raw`places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
print(abs(places.index("School") - places.index("Garage")))`,
    options: ["2", "3", "4", "9"],
    answer: 1,
    exp: "School = 6, Garage = 3. `abs(6 - 3) = 3`."
  },
  {
    id: "c19",
    cat: "Алгоритм",
    level: "medium",
    q: "What is printed?",
    code: String.raw`players = [playerData(0), playerData(1), playerData(2)]
players[0].bid = 7
players[1].bid = 4
players[2].bid = 6
winningBid = players[0].bid
for p in range(1, len(players)):
    if players[p].bid < winningBid:
        winningBid = players[p].bid
print(winningBid)`,
    options: ["4", "6", "7", "17"],
    answer: 0,
    exp: "Алгоритм ищет минимум. Ставки 7, 4, 6 — минимальная равна 4."
  },
  {
    id: "c20",
    cat: "drawStreet",
    level: "medium",
    q: "Both players are at Cafe. Which players are shown on the Cafe line?",
    code: String.raw`places = ["Gym", "Cafe", "Office"]
players = [playerData(1), playerData(1)]
drawStreet(places, players)`,
    options: ["1 and 2", "Only 1", "Only 2", "No players"],
    answer: 0,
    exp: "`drawStreet` добавляет номер каждого игрока, чья позиция совпадает с индексом места. Оба игрока на позиции 1, поэтому на линии Cafe будут 1 и 2."
  },
  {
    id: "c21",
    cat: "processBids",
    level: "hard",
    q: "What is printed by the final line?",
    code: String.raw`places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
players = [playerData(0), playerData(4)]
players[0].bid = 9
players[1].bid = 6
processBids(places, players, "Station", "Gym")
print(players[1].balance, players[1].position)`,
    options: ["52 0", "48 0", "52 4", "56 0"],
    answer: 0,
    exp: "Побеждает Player 2 (ставка 6). Он на Station = 4, pick-up Station = 4 (0 шагов), drop-off Gym = 0 (4 шага). Стоимость 4. Баланс: `50 + 6 - 4 = 52`. Позиция становится 0."
  },
  {
    id: "c22",
    cat: "collectBids",
    level: "hard",
    q: "What could happen if the bid-reset loop is removed from collectBids?",
    code: String.raw`# removed:
# for p in range(len(players)):
#     players[p].bid = -1

bidCount = 0
while bidCount < len(players):
    bidder = random.randint(0, len(players) - 1)
    if players[bidder].bid == -1:
        players[bidder].bid = int(input(...))
        bidCount = bidCount + 1`,
    options: [
      "Old bids remain, so no player may be asked and the loop can run forever",
      "The program always crashes immediately",
      "Every player bids twice",
      "The winner is always Player 1"
    ],
    answer: 0,
    exp: "Если у игроков остались старые ставки (не −1), условие `bid == -1` не сработает, `bidCount` не увеличится — цикл может никогда не закончиться."
  }
];

const SKELETON_FACTS = [
  { label: "Класс", value: "playerData", note: "fuel = 30, balance = 50, bid = -1, position" },
  { label: "Старт", value: "2 игрока", note: "Player 1 — Gym (0), Player 2 — School (6)" },
  { label: "Победа", value: "100", note: "баланс >= 100" },
  { label: "Победитель", value: "min bid", note: "самая низкая ставка" },
  { label: "Стоимость", value: "d1 + d2", note: "до pick-up + от pick-up до drop-off" },
  { label: "Топливо", value: "не используется", note: "только выводится и сбрасывается" }
];

const SKELETON_FUNCTIONS = [
  { name: "playerData.__init__", purpose: "Создаёт игрока и задаёт начальные атрибуты", focus: "класс, объект, конструктор, self" },
  { name: "processBids", purpose: "Находит минимальную ставку, считает cost, обновляет баланс и позицию", focus: "поиск минимума, формулы, трассировка" },
  { name: "collectBids", purpose: "Сбрасывает ставки и собирает по одной с каждого игрока в случайном порядке", focus: "while, sentinel −1, random" },
  { name: "displayStatus", purpose: "Печатает баланс и топливо каждого игрока", focus: "цикл for, f-строки" },
  { name: "getPickUpLocation", purpose: "Возвращает случайное место pick-up", focus: "random, индекс списка" },
  { name: "getDropOffLocation", purpose: "Возвращает случайное место drop-off, не совпадающее с pick-up", focus: "while, сравнение строк" },
  { name: "drawStreet", purpose: "Рисует улицу и отмечает позиции игроков", focus: "вложенные циклы, вывод" },
  { name: "addPlayer", purpose: "Добавляет нового игрока на случайную позицию", focus: "append, len, случайный индекс" },
  { name: "addPlace", purpose: "Добавляет новое место и (в скелете) перемещает Player 2", focus: "append, индекс, потенциальный IndexError" },
  { name: "playGame", purpose: "Сбрасывает игру, проводит раунды и проверяет победу", focus: "while, сброс состояния, условие победы" },
  { name: "main", purpose: "Показывает меню и вызывает нужные функции", focus: "меню, ввод, ветвление" }
];

const BUG_LIST = [
  "`fuel` нигде не уменьшается — топливо не влияет на игру.",
  "`addPlace` всегда двигает `players[1]`; при одном игроке это вызывает `IndexError`.",
  "Нет проверки ставки: принимаются отрицательные числа, текст вызывает `ValueError`, нет верхней границы.",
  "При равных минимальных ставках всегда побеждает игрок с меньшим индексом — это не описано в правилах.",
  "`getDropOffLocation` зациклится навсегда, если в списке только одно место.",
  "Дубликаты названий мест ломают расстояния, потому что `index()` возвращает первое вхождение.",
  "Нет проверки, что в игре осталось достаточно игроков/мест.",
  "Нет сохранения результатов и истории игр.",
  "Проверка победы не прерывает цикл сразу; при нескольких игроках с балансом >= 100 может напечататься несколько победителей.",
  "Нет обработки ошибок ввода в меню: любой другой символ просто игнорируется."
];

const SKELETON_CODE = String.raw`import random

class playerData():
  def __init__(self, position):
    self.fuel = 30
    self.balance = 50
    self.bid = -1
    self.position = position

def processBids(places, players, pickUp, dropOff):
    winningBid = players[0].bid
    winningIndex = 0
    for p in range(1, len(players)):
        if players[p].bid < winningBid:
            winningBid = players[p].bid
            winningIndex = p
    print(f"Player {winningIndex + 1} wins the job")
    print()
    distanceToPickup = abs(players[winningIndex].position - places.index(pickUp))
    distanceBetweenLocations = abs(places.index(pickUp) - places.index(dropOff))
    cost = distanceToPickup + distanceBetweenLocations
    players[winningIndex].balance = players[winningIndex].balance + players[winningIndex].bid - cost
    players[winningIndex].position = places.index(dropOff)

def collectBids(places, players):
    for p in range(len(players)):
        players[p].bid = -1
    bidCount = 0
    while bidCount < len(players):
        bidder = random.randint(0, len(players) - 1)
        if players[bidder].bid == -1:
            players[bidder].bid = int(input(f"Player {bidder + 1}'s bid: "))
            bidCount = bidCount + 1

def displayStatus(players):
    for p in range(len(players)):
        print(f"Player {p + 1} - Balance: {players[p].balance} - Fuel: {players[p].fuel}")
    print()

def getPickUpLocation(places):
    placeIndex = random.randint(0, len(places) - 1)
    place = places[placeIndex]
    return place

def getDropOffLocation(places, start):
    place = start
    while place == start:
        placeIndex = random.randint(0, len(places) - 1)
        place = places[placeIndex]
    return place

def drawStreet(places, players):
    for place in range(len(places)):
        line = ""
        for p in range(len(players)):
            if players[p].position == place:
                line = line + str(p + 1) + " "
            else:
                line = line + "  "
        line = line + " " + places[place]
        print(line)
        if place < len(places) - 1:
            print("       |")
    print()

def addPlayer(places, players):
    players.append(playerData(random.randint(0, len(places) - 1)))
    print(f"Player {len(players)} added")

def addPlace(places, players):
    newPlace = input("Enter new place: ")
    places.append(newPlace)
    players[1].position = len(places) - 1
    print(f"{newPlace} added")

def displayMenu():
    print("(1) Add player")
    print("(2) Add place")
    print("(3) Play game")
    print("(4) Quit")

def playGame(places, players):
    winningBalance = 100
    playing = True
    for p in range(len(players)):
        players[p].balance = 50
        players[p].fuel = 30
    while playing:
        displayStatus(players)
        drawStreet(places, players)
        pickUp = getPickUpLocation(places)
        dropOff = getDropOffLocation(places, pickUp)
        print(f"Transport a package from the {pickUp} to the {dropOff}")
        collectBids(places, players)
        processBids(places, players, pickUp, dropOff)
        for p in range(len(players)):
            if players[p].balance >= winningBalance:
                print(f"Player {p + 1} has won")
                playing = False

def main():
    places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
    players = [playerData(0), playerData(len(places) - 1)]
    selection = ""
    while selection != "4":
        displayMenu()
        selection = input()
        if selection == "1":
            addPlayer(places, players)
        elif selection == "2":
            addPlace(places, players)
        elif selection == "3":
            playGame(places, players)
        elif selection == "4":
            print("Thank you for playing")

if __name__ == "__main__":
    main()`;

const PRACTICAL = [
  {
    id: "p01",
    title: "Расход топлива",
    level: "easy",
    marks: 6,
    tags: ["processBids", "fuel"],
    brief: "The fuel attribute is displayed but never used. Modify processBids so that completing a job uses fuel. One unit of distance costs one unit of fuel. If the winning player does not have enough fuel, the job is not completed.",
    requirements: [
      "Calculate the cost exactly as in the skeleton.",
      "If the winner has enough fuel, subtract the cost from fuel, update balance and move the player to the drop-off.",
      "If the winner does not have enough fuel, print a message and do not change balance or position.",
      "Only print the winner message when the job is actually completed."
    ],
    hints: [
      "Проверку топлива нужно сделать до изменения balance и position.",
      "Стоимость уже посчитана в переменной cost.",
      "Можно использовать `if player.fuel >= cost:` и `else:`."
    ],
    solution: String.raw`def processBids(places, players, pickUp, dropOff):
    winningBid = players[0].bid
    winningIndex = 0
    for p in range(1, len(players)):
        if players[p].bid < winningBid:
            winningBid = players[p].bid
            winningIndex = p

    player = players[winningIndex]
    distanceToPickup = abs(player.position - places.index(pickUp))
    distanceBetweenLocations = abs(places.index(pickUp) - places.index(dropOff))
    cost = distanceToPickup + distanceBetweenLocations

    if player.fuel >= cost:
        player.fuel = player.fuel - cost
        player.balance = player.balance + player.bid - cost
        player.position = places.index(dropOff)
        print(f"Player {winningIndex + 1} wins the job")
    else:
        print(f"Player {winningIndex + 1} does not have enough fuel")
    print()`,
    explanation: "Сначала находим победителя и стоимость. Затем проверяем топливо. Если его хватает, уменьшаем fuel, меняем balance и position. Если нет — игра не должна применять ни одно из этих изменений. Обрати внимание: проверка стоит до обновления, иначе игрок мог бы уйти в минус по топливу."
  },
  {
    id: "p02",
    title: "Валидация ставки",
    level: "medium",
    marks: 8,
    tags: ["validation", "collectBids", "try/except"],
    brief: "Write a function getBid(playerNumber) that repeatedly asks for a bid until the user enters a whole number from 1 to 100 inclusive. It must handle non-numeric input without crashing. Use getBid inside collectBids.",
    requirements: [
      "Use a loop so invalid input is asked again.",
      "Use try/except to catch ValueError.",
      "Reject numbers below 1 or above 100.",
      "Return the valid bid as an integer.",
      "Replace int(input(...)) in collectBids with getBid(...)."
    ],
    hints: [
      "`int()` вызывает ValueError, если строка не является числом.",
      "После `continue` цикл сразу перейдёт к следующей итерации.",
      "Проверка диапазона: `if 1 <= bid <= 100:`."
    ],
    solution: String.raw`def getBid(playerNumber):
    while True:
        try:
            bid = int(input(f"Player {playerNumber}'s bid: "))
        except ValueError:
            print("Enter a whole number.")
            continue

        if 1 <= bid <= 100:
            return bid
        else:
            print("Bid must be between 1 and 100.")

def collectBids(places, players):
    for p in range(len(players)):
        players[p].bid = -1

    bidCount = 0
    while bidCount < len(players):
        bidder = random.randint(0, len(players) - 1)
        if players[bidder].bid == -1:
            players[bidder].bid = getBid(bidder + 1)
            bidCount = bidCount + 1`,
    explanation: "`while True` повторяет ввод до корректного значения. `try/except` перехватывает текст, который нельзя превратить в int. После успешной проверки диапазона функция возвращает bid, и collectBids записывает его игроку. Если нужен другой диапазон (например, 0–100), меняется только условие."
  },
  {
    id: "p03",
    title: "Разрешение ничьей",
    level: "hard",
    marks: 10,
    tags: ["processBids", "algorithm", "tie-break"],
    brief: "If two or more players make the same lowest bid, the winner is the player closest to the pick-up location. If they are still tied, the player with the lower player number wins. Modify processBids to apply these rules.",
    requirements: [
      "The lowest bid still wins.",
      "On equal bids, compare distance to the pick-up.",
      "On equal bids and equal distances, keep the lower player number.",
      "Use the chosen winner for the normal cost/balance/position update."
    ],
    hints: [
      "Нужно хранить не только winningBid, но и winningDistance.",
      "Условие замены победителя становится составным: bid меньше ИЛИ bid равен, а расстояние меньше.",
      "При полном равенстве победитель не меняется — так автоматически сохраняется меньший номер."
    ],
    solution: String.raw`def processBids(places, players, pickUp, dropOff):
    pickupIndex = places.index(pickUp)
    dropIndex = places.index(dropOff)

    winningBid = players[0].bid
    winningDistance = abs(players[0].position - pickupIndex)
    winningIndex = 0

    for p in range(1, len(players)):
        distance = abs(players[p].position - pickupIndex)
        betterBid = players[p].bid < winningBid
        sameBidCloser = (players[p].bid == winningBid and
                         distance < winningDistance)
        if betterBid or sameBidCloser:
            winningBid = players[p].bid
            winningDistance = distance
            winningIndex = p

    print(f"Player {winningIndex + 1} wins the job")
    print()

    player = players[winningIndex]
    distanceToPickup = abs(player.position - pickupIndex)
    distanceBetweenLocations = abs(pickupIndex - dropIndex)
    cost = distanceToPickup + distanceBetweenLocations

    player.balance = player.balance + player.bid - cost
    player.position = dropIndex`,
    explanation: "Сначала сохраняем ставку, расстояние и индекс первого игрока. Для остальных проверяем два случая: ставка меньше ИЛИ ставка равна и расстояние меньше. Если и ставка, и расстояние равны, условие ложно — остаётся игрок, найденный раньше, то есть с меньшим номером. Это классическая задача на составное условие."
  },
  {
    id: "p04",
    title: "Имена игроков",
    level: "medium",
    marks: 6,
    tags: ["class", "addPlayer", "displayStatus"],
    brief: "Add a name to every player. Ask for the name when a new player is added. Show the name in displayStatus and when a player wins a job.",
    requirements: [
      "Add a name attribute in the playerData constructor.",
      "Validate that the name is not empty.",
      "Update the two starting players in main().",
      "Show the name in displayStatus and in the winner message.",
      "Keep the player number available for debugging if possible."
    ],
    hints: [
      "Не забудь обновить все вызовы `playerData(...)`, иначе появится TypeError.",
      "`input(...).strip()` убирает лишние пробелы по краям.",
      "В f-строке можно вывести `players[p].name`."
    ],
    solution: String.raw`class playerData():
  def __init__(self, position, name):
    self.fuel = 30
    self.balance = 50
    self.bid = -1
    self.position = position
    self.name = name

def addPlayer(places, players):
    name = input("Enter player name: ").strip()
    while name == "":
        name = input("Name cannot be empty: ").strip()
    players.append(playerData(random.randint(0, len(places) - 1), name))
    print(f"Player {name} added")

def displayStatus(players):
    for p in players:
        print(f"{p.name} - Balance: {p.balance} - Fuel: {p.fuel}")
    print()

def processBids(places, players, pickUp, dropOff):
    winningBid = players[0].bid
    winningIndex = 0
    for p in range(1, len(players)):
        if players[p].bid < winningBid:
            winningBid = players[p].bid
            winningIndex = p

    print(f"{players[winningIndex].name} wins the job")
    print()

    player = players[winningIndex]
    distanceToPickup = abs(player.position - places.index(pickUp))
    distanceBetweenLocations = abs(places.index(pickUp) - places.index(dropOff))
    cost = distanceToPickup + distanceBetweenLocations
    player.balance = player.balance + player.bid - cost
    player.position = places.index(dropOff)

def main():
    places = ["Gym", "Cafe", "Office", "Garage", "Station", "Market", "School"]
    players = [playerData(0, "Player 1"),
               playerData(len(places) - 1, "Player 2")]
    # остальная часть main() не меняется`,
    explanation: "Имя — ещё один атрибут объекта, поэтому его нужно задать в `__init__` и передать при создании. Главная ловушка — старые вызовы `playerData(0)` без имени: после изменения конструктора их все нужно обновить. В `displayStatus` удобнее идти циклом `for p in players`, а не по индексам."
  },
  {
    id: "p05",
    title: "Исправить addPlace",
    level: "easy",
    marks: 4,
    tags: ["addPlace", "debugging"],
    brief: "The current addPlace moves Player 2 to the new place and crashes if there is only one player. Rewrite it so that it only adds a new place. Reject an empty name and a duplicate name.",
    requirements: [
      "Do not change any player's position.",
      "Reject an empty string.",
      "Reject a place that already exists (case-sensitive is acceptable).",
      "Print a clear message in each case."
    ],
    hints: [
      "Проблемная строка — `players[1].position = len(places) - 1`.",
      "Проверка дубликата: `if newPlace in places:`.",
      "`return` можно использовать, чтобы выйти из функции после ошибки."
    ],
    solution: String.raw`def addPlace(places, players):
    newPlace = input("Enter new place: ").strip()

    while newPlace == "":
        newPlace = input("Place name cannot be empty: ").strip()

    if newPlace in places:
        print("That place already exists")
        return

    places.append(newPlace)
    print(f"{newPlace} added")`,
    explanation: "В скелете `addPlace` без необходимости обращается к `players[1]`: это и двигает второго игрока, и падает при одном игроке. Если по заданию место должно только добавляться, строку с `players[1]` нужно удалить. Параметр `players` остаётся в сигнатуре, чтобы не менять вызов в main, хотя внутри больше не используется."
  },
  {
    id: "p06",
    title: "Сохранение результата в файл",
    level: "medium",
    marks: 8,
    tags: ["file handling", "playGame", "exception"],
    brief: "When a player wins, append a line to results.txt containing the date/time, the winner and the final balance. Handle the case when the file cannot be written.",
    requirements: [
      "Open the file in append mode so old results are kept.",
      "Use a with block to close the file automatically.",
      "Include date and time (datetime is allowed).",
      "Catch OSError and print a helpful message.",
      "Call the function from playGame when the winner is found."
    ],
    hints: [
      "Режим `\"a\"` добавляет строки в конец файла.",
      "`with open(...) as file:` автоматически закрывает файл.",
      "`datetime.now().strftime(\"%Y-%m-%d %H:%M\")` даёт читаемую дату."
    ],
    solution: String.raw`from datetime import datetime

def saveResult(players, winnerIndex):
    try:
        with open("results.txt", "a", encoding="utf-8") as file:
            now = datetime.now().strftime("%Y-%m-%d %H:%M")
            file.write(f"{now} - Player {winnerIndex + 1} ")
            file.write(f"won with balance {players[winnerIndex].balance}\n")
    except OSError:
        print("Could not save the result.")

# внутри playGame:
        for p in range(len(players)):
            if players[p].balance >= winningBalance:
                print(f"Player {p + 1} has won")
                saveResult(players, p)
                playing = False`,
    explanation: "Append-режим важен: если открыть файл в режиме `\"w\"`, все прошлые результаты сотрутся. `with` гарантирует закрытие файла даже при ошибке. `OSError` покрывает проблемы с правами доступа, неверным путём и т.п. Если в задаче уже добавлены имена, замени `Player {winnerIndex + 1}` на имя игрока."
  },
  {
    id: "p07",
    title: "Загрузка мест из файла",
    level: "medium",
    marks: 8,
    tags: ["file handling", "main", "validation"],
    brief: "Read the street places from places.txt, one place per line. Ignore blank lines. If the file cannot be read or contains fewer than two places, use the default list from the skeleton.",
    requirements: [
      "Return a list of place names.",
      "Use strip() to remove newline characters and spaces.",
      "Ignore empty lines.",
      "Validate that at least two places are available.",
      "Use the returned list in main() instead of the hard-coded list."
    ],
    hints: [
      "Читать файл можно циклом `for line in file:`.",
      "`line.strip()` убирает `\\n` и пробелы по краям.",
      "Сравни `len(places) < 2` и верни список по умолчанию."
    ],
    solution: String.raw`def loadPlaces(filename):
    places = []

    try:
        with open(filename, "r", encoding="utf-8") as file:
            for line in file:
                place = line.strip()
                if place != "":
                    places.append(place)
    except OSError:
        print("Could not load places from", filename)

    if len(places) < 2:
        print("Using the default street.")
        return ["Gym", "Cafe", "Office", "Garage",
                "Station", "Market", "School"]

    return places

def main():
    places = loadPlaces("places.txt")
    players = [playerData(0), playerData(len(places) - 1)]
    # остальная часть main() не меняется`,
    explanation: "Функция должна быть устойчивой: отсутствие файла или слишком короткий список не должны ронять игру. `strip()` обязателен, иначе название будет содержать `\\n` и `places.index()` не найдёт его. После загрузки важно проверить минимум два места, иначе `getDropOffLocation` может зациклиться."
  },
  {
    id: "p08",
    title: "Компьютерный игрок",
    level: "hard",
    marks: 10,
    tags: ["collectBids", "random", "AI"],
    brief: "Add a computer-controlled player. It should bid automatically instead of asking for input. Its bid should be the cost of the job plus a random number from 1 to 5, with a minimum bid of 1. Modify collectBids so it knows the current pick-up and drop-off.",
    requirements: [
      "Add an isComputer attribute (and a name is useful).",
      "Create a function addComputer(places, players).",
      "Pass pickUp and dropOff into collectBids.",
      "For a computer player, calculate the cost and set the bid automatically.",
      "Print the computer's bid so the user can see it."
    ],
    hints: [
      "Стоимость считается так же, как в processBids.",
      "`max(1, cost + random.randint(1, 5))` не даст ставке стать нулевой или отрицательной.",
      "Не забудь изменить вызов collectBids в playGame."
    ],
    solution: String.raw`class playerData():
  def __init__(self, position, name="Player", isComputer=False):
    self.fuel = 30
    self.balance = 50
    self.bid = -1
    self.position = position
    self.name = name
    self.isComputer = isComputer

def addComputer(places, players):
    players.append(playerData(random.randint(0, len(places) - 1),
                              "Computer", True))
    print("Computer player added")

def collectBids(places, players, pickUp, dropOff):
    for p in range(len(players)):
        players[p].bid = -1

    bidCount = 0
    while bidCount < len(players):
        bidder = random.randint(0, len(players) - 1)
        if players[bidder].bid == -1:
            player = players[bidder]
            if player.isComputer:
                cost = (abs(player.position - places.index(pickUp)) +
                        abs(places.index(pickUp) - places.index(dropOff)))
                player.bid = max(1, cost + random.randint(1, 5))
                print(f"{player.name}'s bid: {player.bid}")
            else:
                player.bid = int(input(f"{player.name}'s bid: "))
            bidCount = bidCount + 1

# в playGame:
        collectBids(places, players, pickUp, dropOff)`,
    explanation: "Компьютерному игроку нужен признак, по которому collectBids выбирает ветку. Так как для ставки нужна стоимость, функции collectBids теперь нужны pickUp и dropOff. Стратегия «cost + 1..5» даёт небольшую прибыль, но иногда компьютер может проиграть более дешёвой ставке человека. Можно усложнить: учитывать баланс, топливо или случайно иногда делать очень низкую ставку."
  },
  {
    id: "p09",
    title: "История выполненных работ",
    level: "medium",
    marks: 8,
    tags: ["lists", "dictionaries", "file handling"],
    brief: "Store every completed job in a history. Each record should contain the pick-up, drop-off, winner number, bid and cost. Display the history at the end of the game and save it to history.txt.",
    requirements: [
      "Create a list to hold the job records.",
      "Record the job only when it is completed.",
      "Display each job in a readable format.",
      "Save all records to history.txt using a with block.",
      "Keep the existing game behaviour unchanged."
    ],
    hints: [
      "Запись удобно хранить как словарь: `{\"pickUp\": ..., \"dropOff\": ...}`.",
      "Добавляй запись в processBids после расчёта cost.",
      "Для файла используй режим `\"w\"`, если нужен свежий отчёт за игру."
    ],
    solution: String.raw`jobHistory = []

def recordJob(pickUp, dropOff, winnerIndex, bid, cost):
    jobHistory.append({
        "pickUp": pickUp,
        "dropOff": dropOff,
        "winner": winnerIndex + 1,
        "bid": bid,
        "cost": cost
    })

def displayHistory():
    if len(jobHistory) == 0:
        print("No jobs completed.")
        return
    for job in jobHistory:
        print(f"{job['pickUp']} -> {job['dropOff']} | "
              f"Player {job['winner']} | bid {job['bid']} | "
              f"cost {job['cost']}")

def saveHistory(filename="history.txt"):
    try:
        with open(filename, "w", encoding="utf-8") as file:
            for job in jobHistory:
                file.write(f"{job['pickUp']} -> {job['dropOff']} | "
                           f"Player {job['winner']} | "
                           f"bid {job['bid']} | cost {job['cost']}\n")
    except OSError:
        print("Could not save history.")

# в processBids после расчёта cost:
    recordJob(pickUp, dropOff, winningIndex,
              players[winningIndex].bid, cost)

# в конце playGame:
    displayHistory()
    saveHistory()`,
    explanation: "Список словарей — типичный способ хранить записи с несколькими полями. Важно записывать job после того, как определён победитель и посчитана стоимость, но до или после обновления баланса — главное, использовать правильные значения. `jobHistory` можно объявить глобально или передавать как параметр; на экзамене оба варианта обычно допустимы, если объяснён выбор."
  },
  {
    id: "p10",
    title: "Дозаправка на Garage",
    level: "medium",
    marks: 8,
    tags: ["menu", "fuel", "validation"],
    brief: "Add a menu option to refuel a player. A player must be at the Garage, must pay 10 from their balance, and receives 10 fuel up to the maximum of 30. Reject invalid player numbers and a full tank.",
    requirements: [
      "Add option (5) Refuel to the menu.",
      "Check that the chosen player exists.",
      "Check that the player is at the Garage.",
      "Check balance >= 10 and fuel < 30.",
      "Update balance and fuel, then print the result."
    ],
    hints: [
      "Индекс Garage можно получить через `places.index(\"Garage\")`.",
      "`min(30, player.fuel + 10)` не даст превысить максимум.",
      "Не забудь добавить `elif selection == \"5\":` в main."
    ],
    solution: String.raw`def refuel(places, players):
    displayStatus(players)

    try:
        choice = int(input("Which player should refuel? "))
    except ValueError:
        print("Invalid player number.")
        return

    if choice < 1 or choice > len(players):
        print("Invalid player number.")
        return

    player = players[choice - 1]

    if player.position != places.index("Garage"):
        print("The player must be at the Garage.")
        return

    if player.fuel >= 30:
        print("The tank is already full.")
        return

    if player.balance < 10:
        print("Not enough money.")
        return

    player.balance = player.balance - 10
    player.fuel = min(30, player.fuel + 10)
    print(f"Player {choice} refuelled. Fuel: {player.fuel}")

# displayMenu: добавить строку
    print("(5) Refuel")

# main: добавить ветку
        elif selection == "5":
            refuel(places, players)`,
    explanation: "Это задача на набор проверок. Порядок важен: сначала проверяем корректность номера, затем положение, полный бак и деньги. Если проверки пройдены, списываем 10 и добавляем 10 топлива, но не больше 30. В меню можно оставить выход на (4), а (5) просто добавить — условие `while selection != \"4\"` продолжит работать."
  },
  {
    id: "p11",
    title: "Функция расстояния",
    level: "easy",
    marks: 5,
    tags: ["functions", "refactoring"],
    brief: "Write a function calculateDistance(places, start, end) that returns the number of steps between two place names. Use it in processBids for both parts of the cost calculation.",
    requirements: [
      "The function takes the places list and two place names.",
      "It returns an integer distance.",
      "Use places.index() and abs().",
      "Replace the two repeated distance calculations in processBids.",
      "Do not change the meaning of the original formula."
    ],
    hints: [
      "`places.index(start)` и `places.index(end)` дают индексы.",
      "Расстояние — `abs(index1 - index2)`.",
      "Позиция игрока — это индекс, поэтому её нужно превратить в имя: `places[player.position]`."
    ],
    solution: String.raw`def calculateDistance(places, start, end):
    return abs(places.index(start) - places.index(end))

def processBids(places, players, pickUp, dropOff):
    # ... поиск победителя без изменений ...

    player = players[winningIndex]
    distanceToPickup = calculateDistance(
        places, places[player.position], pickUp)
    distanceBetweenLocations = calculateDistance(
        places, pickUp, dropOff)
    cost = distanceToPickup + distanceBetweenLocations

    player.balance = player.balance + player.bid - cost
    player.position = places.index(dropOff)`,
    explanation: "Вынесение повторяющегося расчёта в функцию уменьшает дублирование и снижает риск ошибки. Важно не перепутать типы: позиция игрока — это индекс, а функция принимает названия мест. Поэтому используется `places[player.position]`. Альтернативный вариант — функция, принимающая индексы; тогда вызовы будут чуть короче."
  },
  {
    id: "p12",
    title: "Таблица лидеров",
    level: "medium",
    marks: 6,
    tags: ["sorting", "lists", "output"],
    brief: "Write displayLeaderboard(players) that prints all players sorted by balance from highest to lowest. Show the rank, player number and balance. The original list must not be reordered.",
    requirements: [
      "Sort a copy of the data, not the original players list.",
      "Highest balance first.",
      "Include rank, player number and balance.",
      "Handle any number of players.",
      "Print a heading and a blank line at the end."
    ],
    hints: [
      "`sorted(...)` возвращает новый список, в отличие от `.sort()`.",
      "`enumerate(players, start=1)` даёт номер игрока вместе с объектом.",
      "Ключ сортировки: `key=lambda item: item[1].balance`."
    ],
    solution: String.raw`def displayLeaderboard(players):
    ranked = sorted(enumerate(players, start=1),
                    key=lambda item: item[1].balance,
                    reverse=True)

    print("LEADERBOARD")
    for rank, (playerNumber, player) in enumerate(ranked, start=1):
        print(f"{rank}. Player {playerNumber} - Balance: {player.balance}")
    print()

# вызов, например, в конце playGame:
    displayLeaderboard(players)`,
    explanation: "`sorted()` не меняет исходный список, поэтому порядок игроков для дальнейшей игры сохраняется. `enumerate` нужен, чтобы после сортировки не потерять номер игрока. `lambda` — короткая функция, которая говорит sorted, по какому полю сравнивать объекты. Если в задаче уже есть имена, выводи `player.name` вместо `Player {playerNumber}`."
  },
  {
    id: "p13",
    title: "Счётчик выигранных работ",
    level: "easy",
    marks: 5,
    tags: ["class", "processBids", "displayStatus"],
    brief: "Add a jobsWon attribute to each player, starting at 0. Increase it when the player wins a job and display it in displayStatus.",
    requirements: [
      "Initialise jobsWon in the constructor.",
      "Increment it only for the winner.",
      "Show it in displayStatus.",
      "Reset it when a new game starts in playGame."
    ],
    hints: [
      "Добавь `self.jobsWon = 0` в `__init__`.",
      "Увеличение: `players[winningIndex].jobsWon += 1`.",
      "В playGame не забудь сбросить счётчик вместе с balance и fuel."
    ],
    solution: String.raw`class playerData():
  def __init__(self, position):
    self.fuel = 30
    self.balance = 50
    self.bid = -1
    self.position = position
    self.jobsWon = 0

def displayStatus(players):
    for p in range(len(players)):
        print(f"Player {p + 1} - Balance: {players[p].balance} "
              f"- Fuel: {players[p].fuel} "
              f"- Jobs won: {players[p].jobsWon}")
    print()

# в processBids после определения победителя:
    players[winningIndex].jobsWon = players[winningIndex].jobsWon + 1

# в playGame при сбросе игры:
    for p in range(len(players)):
        players[p].balance = 50
        players[p].fuel = 30
        players[p].jobsWon = 0`,
    explanation: "Новый атрибут нужно добавить в конструктор, иначе при обращении к нему возникнет AttributeError. Счётчик увеличивается ровно один раз за работу — после выбора победителя. Сброс в начале игры делает статистику корректной для каждой новой партии."
  },
  {
    id: "p14",
    title: "Случайная пробка",
    level: "medium",
    marks: 7,
    tags: ["random", "processBids", "cost"],
    brief: "Add a random traffic delay. There is a 20% chance that a job costs 2 extra units. Print a message when this happens and apply the extra cost to fuel and balance calculations.",
    requirements: [
      "Use random to get a 20% chance.",
      "Add 2 to cost only when the delay happens.",
      "Print a clear message.",
      "Use the updated cost for fuel, balance and history if those features exist.",
      "Do not change the winner selection."
    ],
    hints: [
      "20% — это 1 шанс из 5: `random.randint(1, 5) == 1`.",
      "Добавляй 2 к cost до изменения balance.",
      "Если уже есть расход топлива, проверка топлива должна использовать новый cost."
    ],
    solution: String.raw`def processBids(places, players, pickUp, dropOff):
    # ... поиск победителя без изменений ...

    player = players[winningIndex]
    distanceToPickup = abs(player.position - places.index(pickUp))
    distanceBetweenLocations = abs(places.index(pickUp) - places.index(dropOff))
    cost = distanceToPickup + distanceBetweenLocations

    if random.randint(1, 5) == 1:
        cost = cost + 2
        print("Traffic delay! The cost increases by 2.")

    # далее обычное обновление:
    player.balance = player.balance + player.bid - cost
    player.position = places.index(dropOff)`,
    explanation: "`randint(1, 5) == 1` даёт вероятность 1/5, то есть 20%. Важно добавить 2 к cost до расчёта баланса (и топлива, если оно используется), иначе задержка не повлияет на игру. Для тестирования можно временно заменить условие на `True`, чтобы проверить ветку с пробкой."
  },
  {
    id: "p15",
    title: "Выбывание банкротов",
    level: "hard",
    marks: 10,
    tags: ["game logic", "active flag", "processBids"],
    brief: "A player whose balance becomes negative is bankrupt and leaves the game. Modify the program so bankrupt players cannot bid or win, and the game ends when only one active player remains.",
    requirements: [
      "Add an active flag to each player.",
      "Only active players are asked to bid.",
      "Only active players can win a job.",
      "After a job, mark a player with negative balance as inactive.",
      "If only one active player remains, declare that player the winner."
    ],
    hints: [
      "Проще добавить `self.active = True`, чем удалять игроков из списка.",
      "В collectBids считай количество активных игроков и проверяй `players[bidder].active`.",
      "В processBids инициализируй победителя как `None`, потому что игрок 0 может быть неактивен."
    ],
    solution: String.raw`class playerData():
  def __init__(self, position):
    self.fuel = 30
    self.balance = 50
    self.bid = -1
    self.position = position
    self.active = True

def countActive(players):
    count = 0
    for p in players:
        if p.active:
            count = count + 1
    return count

def collectBids(places, players):
    activeCount = 0
    for p in players:
        p.bid = -1
        if p.active:
            activeCount = activeCount + 1

    bidCount = 0
    while bidCount < activeCount:
        bidder = random.randint(0, len(players) - 1)
        if players[bidder].active and players[bidder].bid == -1:
            players[bidder].bid = int(
                input(f"Player {bidder + 1}'s bid: "))
            bidCount = bidCount + 1

def processBids(places, players, pickUp, dropOff):
    winningIndex = -1
    winningBid = None

    for p in range(len(players)):
        if not players[p].active:
            continue
        if winningBid is None or players[p].bid < winningBid:
            winningBid = players[p].bid
            winningIndex = p

    if winningIndex == -1:
        return

    # ... расчёт cost и обновление баланса/позиции ...

    if players[winningIndex].balance < 0:
        players[winningIndex].active = False
        print(f"Player {winningIndex + 1} is bankrupt")

# в playGame перед раундом:
    if countActive(players) <= 1:
        for p in range(len(players)):
            if players[p].active:
                print(f"Player {p + 1} wins the game")
        playing = False
        break`,
    explanation: "Флаг active позволяет не удалять элементы из списка (удаление во время циклов — источник ошибок). В collectBids важно считать именно активных игроков, иначе цикл будет ждать ставки от выбывших. В processBids нельзя брать `players[0].bid` как начальное значение: игрок 0 может быть неактивен, поэтому используется `None`. После изменения баланса банкрот выбывает, а игра проверяет, не остался ли единственный активный игрок."
  },
  {
    id: "p16",
    title: "План тестирования processBids",
    level: "medium",
    marks: 6,
    tags: ["testing", "trace table", "exam skill"],
    brief: "Write a test plan for processBids. Include one normal test, one boundary/tie test and one erroneous/extreme test. For each test state the input, the expected result and what the test checks.",
    requirements: [
      "Use realistic place names and positions.",
      "Show bids and the chosen pick-up/drop-off.",
      "State the expected winner, balance and position.",
      "Explain what each test proves.",
      "Mention at least one weakness revealed by the erroneous test."
    ],
    hints: [
      "Нормальный тест: разные ставки, победитель очевиден.",
      "Граничный: равные минимальные ставки — проверка порядка выбора.",
      "Ошибочный: отрицательная ставка или нечисловой ввод — проверка валидации."
    ],
    solution: String.raw`TEST 1 — normal
Input:
  Player 1 position 0, bid 8
  Player 2 position 6, bid 5
  pick-up Office (index 2), drop-off Market (index 5)
Expected:
  Player 2 wins.
  Cost = abs(6-2) + abs(2-5) = 4 + 3 = 7
  Balance = 50 + 5 - 7 = 48
  Position = 5
Checks: the lowest bid wins and the distance formula is correct.

TEST 2 — boundary / tie
Input:
  Player 1 position 0, bid 5
  Player 2 position 6, bid 5
  pick-up Office (2), drop-off Market (5)
Expected:
  Player 1 wins (lower index).
  Cost = abs(0-2) + abs(2-5) = 2 + 3 = 5
  Balance = 50 + 5 - 5 = 50
  Position = 5
Checks: behaviour when bids are equal.

TEST 3 — erroneous / extreme
Input:
  Player 1 bid -5
  Player 2 bid 10
  pick-up Office (2), drop-off Market (5)
Expected with the skeleton:
  Player 1 wins because -5 is the lowest bid.
This reveals that the program does not validate bids.
After adding validation, the expected result is that -5 is rejected
and the user is asked to enter a valid bid.`,
    explanation: "Хороший тест-план проверяет не только «обычный» сценарий, но и границы, и ошибочные данные. В тесте 3 важно показать, что скелет принимает отрицательную ставку: это не «правильное» поведение, а найденный недостаток. После доработки ожидаемый результат меняется — это тоже часть тестирования."
  },
  {
    id: "p17",
    title: "Валидация меню",
    level: "easy",
    marks: 4,
    tags: ["menu", "validation", "while"],
    brief: "The main menu currently ignores any input that is not 1, 2, 3 or 4. Write a getMenuChoice() function that keeps asking until the user enters a valid option.",
    requirements: [
      "Display the menu inside the function or just before input.",
      "Accept only the strings \"1\", \"2\", \"3\" or \"4\".",
      "Print an error message for invalid input.",
      "Return the valid choice.",
      "Use the function in main()."
    ],
    hints: [
      "Удобно проверять `if selection in [\"1\", \"2\", \"3\", \"4\"]:`.",
      "`while True` повторяет ввод до корректного значения.",
      "В main замени `displayMenu(); selection = input()` на один вызов."
    ],
    solution: String.raw`def getMenuChoice():
    while True:
        displayMenu()
        selection = input()
        if selection in ["1", "2", "3", "4"]:
            return selection
        print("Enter 1, 2, 3 or 4.")

def main():
    places = ["Gym", "Cafe", "Office", "Garage",
              "Station", "Market", "School"]
    players = [playerData(0), playerData(len(places) - 1)]
    selection = ""

    while selection != "4":
        selection = getMenuChoice()
        if selection == "1":
            addPlayer(places, players)
        elif selection == "2":
            addPlace(places, players)
        elif selection == "3":
            playGame(places, players)
        elif selection == "4":
            print("Thank you for playing")`,
    explanation: "Функция возвращает только допустимую строку, поэтому main больше не получает неожиданных значений. Проверка строк, а не int, удобна: не нужно обрабатывать ValueError, а вариантов всего четыре. Если добавишь пункт (5), не забудь расширить список допустимых значений."
  },
  {
    id: "p18",
    title: "Остановиться на первом победителе",
    level: "easy",
    marks: 4,
    tags: ["playGame", "loop", "debugging"],
    brief: "The winner check is inside a for loop and sets playing = False but does not break. Explain why this can be a problem and modify the code to stop at the first winner.",
    requirements: [
      "Explain the role of the for loop.",
      "Add a break after finding a winner.",
      "Make sure the while loop ends after the break.",
      "Do not change the winning condition."
    ],
    hints: [
      "`playing = False` не прерывает текущий for-цикл.",
      "`break` выходит только из for, но затем while проверяет playing и завершается.",
      "`return` тоже остановит игру, но завершит всю функцию playGame."
    ],
    solution: String.raw`for p in range(len(players)):
    if players[p].balance >= winningBalance:
        print(f"Player {p + 1} has won")
        playing = False
        break`,
    explanation: "Без `break` цикл for продолжает проверять остальных игроков. Обычно баланс меняется только у одного игрока за раунд, поэтому проблема редкая, но если у нескольких игроков баланс уже >= 100, программа напечатает несколько победителей. `break` останавливает for, а затем условие `while playing` завершает игру. `return` тоже допустим, если после победы не нужно выполнять код в конце playGame."
  }
];

