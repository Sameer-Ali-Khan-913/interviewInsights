export const questionData = [
  {
    "id": "java-01",
    "technology": "Java",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is Java?",
    "short": "Java is an object-oriented, class-based language designed to run on many platforms.",
    "explanation": "Java source is compiled into bytecode. The JVM executes that bytecode, which is why the same compiled program can run on different operating systems with a compatible JVM.",
    "example": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}",
    "flow": "Source code → javac → bytecode → JVM → output",
    "tags": [
      "JVM",
      "bytecode"
    ]
  },
  {
    "id": "java-02",
    "technology": "Java",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is the difference between JDK, JRE and JVM?",
    "short": "JDK is for development, JRE provides runtime libraries, and JVM executes bytecode.",
    "explanation": "JDK contains tools such as javac plus the runtime. JRE conceptually contains the JVM and libraries needed to run Java applications. JVM is the execution engine.",
    "example": "javac Main.java\njava Main",
    "flow": "JDK → compile → bytecode → JRE/JVM → run",
    "tags": [
      "JDK",
      "JRE",
      "JVM"
    ]
  },
  {
    "id": "java-03",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Easy",
    "question": "What is a class and an object?",
    "short": "A class is a blueprint; an object is an instance created from that blueprint.",
    "explanation": "A class defines state and behavior. An object occupies memory and has its own state while using the behavior defined by its class.",
    "example": "class Car {\n  String color;\n  void drive() { System.out.println(\"Driving\"); }\n}\n\nCar c = new Car();\nc.color = \"Red\";\nc.drive();",
    "flow": "Class → new → object → access members",
    "tags": [
      "class",
      "object"
    ]
  },
  {
    "id": "java-04",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Easy",
    "question": "What are the four pillars of OOP?",
    "short": "Encapsulation, inheritance, polymorphism and abstraction are the four commonly taught pillars.",
    "explanation": "Encapsulation protects state, inheritance enables reuse, polymorphism allows one interface to represent different implementations, and abstraction hides unnecessary implementation details.",
    "example": "class Account {\n  private double balance;\n  public void deposit(double amount) { balance += amount; }\n  public double getBalance() { return balance; }\n}",
    "flow": "Object → encapsulate → inherit/abstract → polymorphic behavior",
    "tags": [
      "OOP",
      "encapsulation"
    ]
  },
  {
    "id": "java-05",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Easy",
    "question": "What is encapsulation?",
    "short": "Encapsulation bundles data with methods and controls direct access to that data.",
    "explanation": "A common Java approach is private fields with public methods that validate or expose controlled operations.",
    "example": "class User {\n  private String name;\n  public void setName(String name) {\n    if (name != null && !name.isBlank()) this.name = name;\n  }\n  public String getName() { return name; }\n}",
    "flow": "private data → method validation → controlled access",
    "tags": [
      "encapsulation",
      "private"
    ]
  },
  {
    "id": "java-06",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Easy",
    "question": "What is inheritance?",
    "short": "A child class can reuse accessible members of a parent class.",
    "explanation": "Java uses extends for class inheritance. It supports single class inheritance, while multiple inheritance of type can be achieved through interfaces.",
    "example": "class Animal { void eat() {} }\nclass Dog extends Animal { void bark() {} }\n\nDog d = new Dog();\nd.eat();\nd.bark();",
    "flow": "Parent → extends → Child → inherited + own behavior",
    "tags": [
      "extends",
      "inheritance"
    ]
  },
  {
    "id": "java-07",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Medium",
    "question": "What is method overloading?",
    "short": "Overloading means multiple methods have the same name but different parameter lists.",
    "explanation": "The compiler selects the matching method based on the arguments. Changing only the return type is not enough to overload a method.",
    "example": "class MathUtil {\n  int add(int a, int b) { return a + b; }\n  int add(int a, int b, int c) { return a + b + c; }\n}",
    "flow": "Same method name → different parameters → compiler selects",
    "tags": [
      "overloading",
      "compile-time"
    ]
  },
  {
    "id": "java-08",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Medium",
    "question": "What is method overriding?",
    "short": "Overriding lets a child class provide its own implementation of an inherited method.",
    "explanation": "The method signature must match the inherited method. With normal instance methods, the implementation is selected at runtime based on the actual object.",
    "example": "class Animal { void sound() { System.out.println(\"Animal\"); } }\nclass Dog extends Animal {\n  @Override void sound() { System.out.println(\"Bark\"); }\n}\nAnimal a = new Dog();\na.sound();",
    "flow": "Parent reference → child object → overridden method at runtime",
    "tags": [
      "overriding",
      "runtime"
    ]
  },
  {
    "id": "java-09",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Medium",
    "question": "What is polymorphism?",
    "short": "Polymorphism means one reference or interface can work with different concrete object types.",
    "explanation": "A parent reference can refer to a child object. The overridden method that belongs to the actual object can execute at runtime.",
    "example": "Animal a = new Dog();\na.sound();",
    "flow": "Reference type → actual object → matching implementation",
    "tags": [
      "polymorphism"
    ]
  },
  {
    "id": "java-10",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Easy",
    "question": "What is abstraction?",
    "short": "Abstraction exposes what an object can do while hiding how it does it.",
    "explanation": "Java supports abstraction with abstract classes and interfaces. Callers use the contract without depending on implementation details.",
    "example": "interface Payment {\n  void pay(double amount);\n}\nclass UPI implements Payment {\n  public void pay(double amount) { System.out.println(\"UPI: \" + amount); }\n}",
    "flow": "Contract → implementation → caller uses contract",
    "tags": [
      "abstraction",
      "interface"
    ]
  },
  {
    "id": "java-11",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Easy",
    "question": "What is an interface?",
    "short": "An interface defines a contract that implementing classes must follow.",
    "explanation": "A class uses implements to provide interface behavior. Interfaces are useful for loose coupling and multiple inheritance of type.",
    "example": "interface Flyable { void fly(); }\nclass Bird implements Flyable {\n  public void fly() { System.out.println(\"Flying\"); }\n}",
    "flow": "Interface → implements → class supplies methods",
    "tags": [
      "interface"
    ]
  },
  {
    "id": "java-12",
    "technology": "Java",
    "category": "OOP",
    "difficulty": "Medium",
    "question": "What is the difference between abstract class and interface?",
    "short": "An abstract class can share state and implementation; an interface primarily defines a contract.",
    "explanation": "A class can extend one class but implement multiple interfaces. Modern Java interfaces can also contain default and static methods.",
    "example": "abstract class Shape {\n  abstract double area();\n  void print() { System.out.println(\"Shape\"); }\n}\ninterface Printable { void print(); }",
    "flow": "Choose shared base → abstract class; choose capability/contract → interface",
    "tags": [
      "abstract",
      "interface"
    ]
  },
  {
    "id": "java-13",
    "technology": "Java",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "Why is String immutable in Java?",
    "short": "A String cannot be changed after it is created.",
    "explanation": "Immutability makes strings safe to share, supports string pooling, and helps when strings are used as keys or security-sensitive values. Operations create another String.",
    "example": "String s = \"Java\";\ns.concat(\" 17\");\nSystem.out.println(s); // Java\ns = s.concat(\" 17\");",
    "flow": "String → operation → new String → original unchanged",
    "tags": [
      "String",
      "immutable"
    ]
  },
  {
    "id": "java-14",
    "technology": "Java",
    "category": "Basics",
    "difficulty": "Medium",
    "question": "What is StringBuilder?",
    "short": "StringBuilder is a mutable sequence useful for repeated string modifications.",
    "explanation": "Repeated concatenation inside loops can create many temporary String objects. StringBuilder changes one mutable buffer and is commonly used for building strings efficiently.",
    "example": "StringBuilder sb = new StringBuilder();\nfor (int i = 1; i <= 3; i++) {\n  sb.append(i);\n}\nSystem.out.println(sb);",
    "flow": "Create buffer → append repeatedly → convert/read result",
    "tags": [
      "StringBuilder"
    ]
  },
  {
    "id": "java-15",
    "technology": "Java",
    "category": "Collections",
    "difficulty": "Easy",
    "question": "What is ArrayList?",
    "short": "ArrayList is a resizable array implementation of List.",
    "explanation": "It keeps insertion order, permits duplicates, and provides index-based access. Middle insertions/removals can require shifting elements.",
    "example": "List<String> names = new ArrayList<>();\nnames.add(\"Sam\");\nnames.add(\"Ali\");\nSystem.out.println(names.get(0));",
    "flow": "List → add → dynamic storage → get(index)",
    "tags": [
      "ArrayList",
      "List"
    ]
  },
  {
    "id": "java-16",
    "technology": "Java",
    "category": "Collections",
    "difficulty": "Easy",
    "question": "What is HashSet?",
    "short": "HashSet stores unique elements and does not guarantee insertion order.",
    "explanation": "It uses hashing to locate elements. Adding a duplicate according to equals/hashCode does not create another element.",
    "example": "Set<Integer> ids = new HashSet<>();\nids.add(10);\nids.add(10);\nSystem.out.println(ids.size()); // 1",
    "flow": "hashCode → bucket → equals → unique element",
    "tags": [
      "HashSet",
      "Set"
    ]
  },
  {
    "id": "java-17",
    "technology": "Java",
    "category": "Collections",
    "difficulty": "Medium",
    "question": "What is HashMap?",
    "short": "HashMap stores key-value pairs and uses hashing for lookup.",
    "explanation": "Keys are used to find values. A key is unique; putting another value for the same key replaces the previous value. Correct equals/hashCode behavior matters for custom keys.",
    "example": "Map<Integer,String> users = new HashMap<>();\nusers.put(1, \"Sameer\");\nusers.put(2, \"Ali\");\nSystem.out.println(users.get(1));",
    "flow": "key → hash → bucket → key match → value",
    "tags": [
      "HashMap",
      "Map"
    ]
  },
  {
    "id": "java-18",
    "technology": "Java",
    "category": "Collections",
    "difficulty": "Medium",
    "question": "Why are equals() and hashCode() related?",
    "short": "Objects considered equal should return the same hash code.",
    "explanation": "Hash-based collections use hashCode to find a candidate bucket and equals to compare keys. Breaking the contract can make lookups unreliable.",
    "example": "class User {\n  int id;\n  public boolean equals(Object o) { return o instanceof User u && id == u.id; }\n  public int hashCode() { return Integer.hashCode(id); }\n}",
    "flow": "hashCode → candidate bucket → equals → match",
    "tags": [
      "equals",
      "hashCode"
    ]
  },
  {
    "id": "java-19",
    "technology": "Java",
    "category": "Exceptions",
    "difficulty": "Easy",
    "question": "What is exception handling?",
    "short": "It lets a program respond to exceptional situations instead of failing without control.",
    "explanation": "Java uses try, catch, finally, throw and throws. Code that may fail is placed in try and a compatible exception can be handled in catch.",
    "example": "try {\n  int x = 10 / 0;\n} catch (ArithmeticException e) {\n  System.out.println(\"Invalid division\");\n}",
    "flow": "try → exception → catch → recovery",
    "tags": [
      "try",
      "catch"
    ]
  },
  {
    "id": "java-20",
    "technology": "Java",
    "category": "Exceptions",
    "difficulty": "Medium",
    "question": "What is the difference between checked and unchecked exceptions?",
    "short": "Checked exceptions are checked by the compiler; unchecked exceptions are RuntimeException subclasses.",
    "explanation": "Checked exceptions must generally be caught or declared. Runtime exceptions usually indicate programming errors or invalid runtime state and are not compiler-enforced.",
    "example": "void read() throws IOException {\n  Files.readString(Path.of(\"a.txt\"));\n}",
    "flow": "Compiler checks IOException → catch or throws",
    "tags": [
      "checked",
      "unchecked"
    ]
  },
  {
    "id": "java-21",
    "technology": "Java",
    "category": "Exceptions",
    "difficulty": "Easy",
    "question": "What is finally?",
    "short": "finally is used for cleanup code that should normally run after try/catch.",
    "explanation": "It runs whether the try block succeeds or an exception is caught, with a few abnormal termination cases. try-with-resources is usually preferred for closeable resources.",
    "example": "try {\n  System.out.println(\"work\");\n} finally {\n  System.out.println(\"cleanup\");\n}",
    "flow": "try → catch if needed → finally",
    "tags": [
      "finally"
    ]
  },
  {
    "id": "java-22",
    "technology": "Java",
    "category": "Collections",
    "difficulty": "Medium",
    "question": "What is the difference between List, Set and Map?",
    "short": "List is ordered and allows duplicates; Set stores unique values; Map stores key-value pairs.",
    "explanation": "Choose based on the data relationship: sequence, uniqueness, or lookup by key.",
    "example": "List<Integer> a = List.of(1,1,2);\nSet<Integer> b = Set.of(1,2);\nMap<Integer,String> c = Map.of(1,\"A\");",
    "flow": "Requirement → List/Set/Map → appropriate operations",
    "tags": [
      "List",
      "Set",
      "Map"
    ]
  },
  {
    "id": "java-23",
    "technology": "Java",
    "category": "Java 8+",
    "difficulty": "Easy",
    "question": "What is a lambda expression?",
    "short": "A lambda is a compact way to represent behavior for a functional interface.",
    "explanation": "It is commonly used with collections and streams. The parameter and return types can often be inferred by the compiler.",
    "example": "List<Integer> nums = List.of(1,2,3);\nnums.forEach(n -> System.out.println(n));",
    "flow": "Functional interface → lambda → behavior passed as value",
    "tags": [
      "lambda",
      "functional"
    ]
  },
  {
    "id": "java-24",
    "technology": "Java",
    "category": "Java 8+",
    "difficulty": "Medium",
    "question": "What is a Stream?",
    "short": "A Stream provides a declarative way to process collections of data.",
    "explanation": "A stream pipeline usually has a source, intermediate operations such as filter/map, and a terminal operation such as collect or forEach.",
    "example": "List<Integer> result = nums.stream()\n  .filter(n -> n % 2 == 0)\n  .map(n -> n * 2)\n  .toList();",
    "flow": "Source → filter → map → terminal operation",
    "tags": [
      "Stream",
      "filter",
      "map"
    ]
  },
  {
    "id": "java-25",
    "technology": "Java",
    "category": "Generics",
    "difficulty": "Medium",
    "question": "What are generics?",
    "short": "Generics provide compile-time type safety for classes, methods and collections.",
    "explanation": "They let the compiler know the expected element type and reduce explicit casts when retrieving values.",
    "example": "List<String> names = new ArrayList<>();\nnames.add(\"Sameer\");\nString name = names.get(0);",
    "flow": "Type parameter → compile-time checking → safer access",
    "tags": [
      "generics"
    ]
  },
  {
    "id": "java-26",
    "technology": "Java",
    "category": "Memory",
    "difficulty": "Medium",
    "question": "What is garbage collection?",
    "short": "Garbage collection automatically reclaims memory from objects that are no longer reachable.",
    "explanation": "The JVM identifies unreachable objects and can reclaim their heap memory. Developers generally do not manually free Java objects.",
    "example": "User u = new User();\nu = null;\n// The old object may become eligible for GC",
    "flow": "Object created → becomes unreachable → eligible → GC may reclaim",
    "tags": [
      "GC",
      "heap"
    ]
  },
  {
    "id": "java-27",
    "technology": "Java",
    "category": "Concurrency",
    "difficulty": "Medium",
    "question": "What is a thread?",
    "short": "A thread is an independent path of execution within a process.",
    "explanation": "Java can run multiple threads concurrently. Thread creation can use Thread, Runnable, executors and other concurrency APIs.",
    "example": "Thread t = new Thread(() -> System.out.println(\"Running\"));\nt.start();",
    "flow": "Create task → start thread → run concurrently",
    "tags": [
      "Thread",
      "concurrency"
    ]
  },
  {
    "id": "java-28",
    "technology": "Java",
    "category": "Concurrency",
    "difficulty": "Medium",
    "question": "What is synchronization?",
    "short": "Synchronization controls concurrent access to shared mutable state.",
    "explanation": "A synchronized method or block allows only one thread at a time to enter the protected section for a given monitor, preventing certain race conditions.",
    "example": "synchronized void increment() {\n  count++;\n}",
    "flow": "Multiple threads → shared state → lock → one enters critical section",
    "tags": [
      "synchronized",
      "race-condition"
    ]
  },
  {
    "id": "java-29",
    "technology": "Java",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is the difference between == and equals()?",
    "short": "== compares primitive values or object references; equals() is intended for logical object equality.",
    "explanation": "For objects, == asks whether references point to the same object. equals() can be overridden to compare meaningful state.",
    "example": "String a = new String(\"Java\");\nString b = new String(\"Java\");\nSystem.out.println(a == b);      // false\nSystem.out.println(a.equals(b)); // true",
    "flow": "References → == identity; equals() → logical equality",
    "tags": [
      "==",
      "equals"
    ]
  },
  {
    "id": "java-30",
    "technology": "Java",
    "category": "Basics",
    "difficulty": "Medium",
    "question": "What is the static keyword?",
    "short": "static makes a member belong to the class rather than a particular object.",
    "explanation": "Static fields are shared by instances, and static methods can be called through the class. A static method cannot directly access instance fields without an object.",
    "example": "class Counter {\n  static int count;\n  Counter() { count++; }\n}\nnew Counter();\nnew Counter();\nSystem.out.println(Counter.count);",
    "flow": "Class loading → shared static member → all objects use same value",
    "tags": [
      "static",
      "class"
    ]
  },
  {
    "id": "js-01",
    "technology": "JavaScript",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is JavaScript?",
    "short": "JavaScript is a dynamic programming language widely used for browser and server applications.",
    "explanation": "In browsers it can manipulate the DOM, respond to events and call APIs. It also runs outside browsers through environments such as Node.js.",
    "example": "const message = \"Hello\";\nconsole.log(message);",
    "flow": "Source → JavaScript engine → execution → result",
    "tags": [
      "language",
      "runtime"
    ]
  },
  {
    "id": "js-02",
    "technology": "JavaScript",
    "category": "Variables",
    "difficulty": "Easy",
    "question": "What is the difference between var, let and const?",
    "short": "let and const are block scoped; var is function scoped.",
    "explanation": "let can be reassigned, const cannot be reassigned, and var can be redeclared. let/const also have a temporal dead zone before initialization.",
    "example": "let age = 22;\nage = 23;\nconst name = \"Sameer\";\nvar city = \"Hyderabad\";",
    "flow": "Declaration → scope → initialization → access",
    "tags": [
      "let",
      "const",
      "var"
    ]
  },
  {
    "id": "js-03",
    "technology": "JavaScript",
    "category": "Scope",
    "difficulty": "Medium",
    "question": "What is lexical scope?",
    "short": "Lexical scope means variable access is determined by where code is written.",
    "explanation": "An inner function can access variables from its outer lexical environment even after the outer function has returned.",
    "example": "function outer() {\n  const x = 10;\n  return function inner() {\n    return x;\n  };\n}\nconst getX = outer();\nconsole.log(getX());",
    "flow": "Nested code → outer environment → variable lookup",
    "tags": [
      "scope",
      "lexical"
    ]
  },
  {
    "id": "js-04",
    "technology": "JavaScript",
    "category": "Functions",
    "difficulty": "Medium",
    "question": "What is a closure?",
    "short": "A closure is a function bundled with access to its surrounding lexical environment.",
    "explanation": "The inner function keeps access to variables from the outer function. Closures are useful for private state, callbacks and factories.",
    "example": "function counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = counter();\nnext();\nnext();",
    "flow": "Outer call → inner function created → environment retained → state persists",
    "tags": [
      "closure",
      "scope"
    ]
  },
  {
    "id": "js-05",
    "technology": "JavaScript",
    "category": "Hoisting",
    "difficulty": "Medium",
    "question": "What is hoisting?",
    "short": "JavaScript processes declarations before executing the surrounding code, but initialization rules differ.",
    "explanation": "Function declarations can be called before their source line. var is initialized as undefined, while let and const are in the temporal dead zone until initialization.",
    "example": "console.log(value); // undefined\nvar value = 10;\n\nsayHi();\nfunction sayHi() { console.log(\"Hi\"); }",
    "flow": "Creation phase → declarations registered → execution phase",
    "tags": [
      "hoisting",
      "TDZ"
    ]
  },
  {
    "id": "js-06",
    "technology": "JavaScript",
    "category": "Functions",
    "difficulty": "Medium",
    "question": "What is the difference between regular functions and arrow functions?",
    "short": "Arrow functions have lexical this and do not have their own arguments object.",
    "explanation": "They are concise and useful for callbacks. A regular function gets this based on how it is called, while an arrow captures this from its surrounding scope.",
    "example": "const user = {\n  name: \"Sam\",\n  regular() { return this.name; },\n  arrow: () => this.name\n};",
    "flow": "Function call → this determined differently → result",
    "tags": [
      "arrow",
      "this"
    ]
  },
  {
    "id": "js-07",
    "technology": "JavaScript",
    "category": "This",
    "difficulty": "Medium",
    "question": "What is this in JavaScript?",
    "short": "this generally refers to the object associated with the current function call, with special rules for arrows.",
    "explanation": "For a method call obj.fn(), this is usually obj. In strict standalone calls it is undefined, while arrow functions inherit this lexically.",
    "example": "const user = {\n  name: \"Sam\",\n  greet() { return this.name; }\n};\nconsole.log(user.greet());",
    "flow": "Call site → this binding → function uses this",
    "tags": [
      "this",
      "context"
    ]
  },
  {
    "id": "js-08",
    "technology": "JavaScript",
    "category": "Arrays",
    "difficulty": "Easy",
    "question": "What does map() do?",
    "short": "map creates a new array by transforming every element.",
    "explanation": "The callback runs once for each element and its return value becomes the corresponding element in the new array.",
    "example": "const nums = [1,2,3];\nconst doubled = nums.map(n => n * 2);",
    "flow": "Array → callback for each item → transformed array",
    "tags": [
      "map",
      "arrays"
    ]
  },
  {
    "id": "js-09",
    "technology": "JavaScript",
    "category": "Arrays",
    "difficulty": "Easy",
    "question": "What does filter() do?",
    "short": "filter creates a new array containing elements that pass a condition.",
    "explanation": "The callback should return a truthy or falsy result. Elements with truthy results remain in the new array.",
    "example": "const nums = [1,2,3,4];\nconst even = nums.filter(n => n % 2 === 0);",
    "flow": "Array → condition → keep matching items",
    "tags": [
      "filter",
      "arrays"
    ]
  },
  {
    "id": "js-10",
    "technology": "JavaScript",
    "category": "Arrays",
    "difficulty": "Medium",
    "question": "What does reduce() do?",
    "short": "reduce combines an array into one accumulated result.",
    "explanation": "It receives an accumulator and current value. The accumulator can be a number, object, array or any other value.",
    "example": "const nums = [1,2,3,4];\nconst total = nums.reduce((sum, n) => sum + n, 0);",
    "flow": "Initial value → item → accumulator update → final value",
    "tags": [
      "reduce",
      "arrays"
    ]
  },
  {
    "id": "js-11",
    "technology": "JavaScript",
    "category": "Objects",
    "difficulty": "Easy",
    "question": "How do you destructure an object?",
    "short": "Destructuring extracts properties into variables using a concise syntax.",
    "explanation": "The variable names normally match property names, and aliases/defaults can also be used.",
    "example": "const user = { name: \"Sam\", age: 22 };\nconst { name, age } = user;",
    "flow": "Object → property extraction → variables",
    "tags": [
      "destructuring",
      "objects"
    ]
  },
  {
    "id": "js-12",
    "technology": "JavaScript",
    "category": "Objects",
    "difficulty": "Easy",
    "question": "What is the spread operator?",
    "short": "Spread expands iterable values or object properties into another array/object.",
    "explanation": "It is commonly used for copying and merging shallow structures. Nested objects are still shared references.",
    "example": "const a = [1,2];\nconst b = [...a, 3];\nconst user2 = { ...user, age: 23 };",
    "flow": "Source → spread → new shallow structure",
    "tags": [
      "spread",
      "copy"
    ]
  },
  {
    "id": "js-13",
    "technology": "JavaScript",
    "category": "Objects",
    "difficulty": "Medium",
    "question": "What is the difference between shallow and deep copy?",
    "short": "A shallow copy copies the outer structure but nested references can still be shared.",
    "explanation": "A deep copy creates independent nested data. The correct technique depends on the data and supported types; structuredClone is a modern option for many values.",
    "example": "const a = { user: { name: \"Sam\" } };\nconst b = { ...a };\nb.user.name = \"Ali\";\nconsole.log(a.user.name); // Ali",
    "flow": "Outer copy → nested reference shared → mutation affects both",
    "tags": [
      "shallow",
      "deep-copy"
    ]
  },
  {
    "id": "js-14",
    "technology": "JavaScript",
    "category": "Async",
    "difficulty": "Medium",
    "question": "What is a Promise?",
    "short": "A Promise represents the eventual success or failure of an asynchronous operation.",
    "explanation": "It starts pending and becomes fulfilled or rejected. then handles fulfillment, catch handles rejection and finally runs after settlement.",
    "example": "fetch(\"/api/products\")\n  .then(r => r.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));",
    "flow": "Start → pending → fulfilled/rejected → handlers",
    "tags": [
      "Promise",
      "async"
    ]
  },
  {
    "id": "js-15",
    "technology": "JavaScript",
    "category": "Async",
    "difficulty": "Easy",
    "question": "What is async/await?",
    "short": "async/await provides readable syntax for consuming Promises.",
    "explanation": "An async function returns a Promise. await pauses that async function until the Promise settles, without blocking the JavaScript thread.",
    "example": "async function load() {\n  const response = await fetch(\"/api/products\");\n  const data = await response.json();\n  return data;\n}",
    "flow": "async function → await Promise → result → continue",
    "tags": [
      "async",
      "await"
    ]
  },
  {
    "id": "js-16",
    "technology": "JavaScript",
    "category": "Async",
    "difficulty": "Medium",
    "question": "What is the event loop?",
    "short": "The event loop coordinates synchronous code with queued asynchronous callbacks.",
    "explanation": "JavaScript runs synchronous code on the call stack. When the stack is empty, queued jobs can be processed according to the event-loop rules; Promise reactions use the microtask queue.",
    "example": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "flow": "Stack → synchronous A/D → microtask C → task B",
    "tags": [
      "event-loop",
      "microtask"
    ]
  },
  {
    "id": "js-17",
    "technology": "JavaScript",
    "category": "Async",
    "difficulty": "Medium",
    "question": "What is the difference between microtasks and macrotasks?",
    "short": "Promise callbacks are microtasks; timers are tasks/macrotasks.",
    "explanation": "After the current synchronous work, the runtime processes microtasks before moving to the next task in the usual browser event-loop model.",
    "example": "setTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve().then(() => console.log(\"promise\"));",
    "flow": "Current task → microtasks → next task",
    "tags": [
      "microtask",
      "timer"
    ]
  },
  {
    "id": "js-18",
    "technology": "JavaScript",
    "category": "Web",
    "difficulty": "Easy",
    "question": "What is fetch()?",
    "short": "fetch() is a browser API for making network requests and returns a Promise.",
    "explanation": "You usually await the response, check relevant HTTP status behavior, parse the body and handle errors.",
    "example": "async function getUsers() {\n  const res = await fetch(\"/api/users\");\n  if (!res.ok) throw new Error(\"Request failed\");\n  return res.json();\n}",
    "flow": "Request → response → status check → parse body",
    "tags": [
      "fetch",
      "HTTP"
    ]
  },
  {
    "id": "js-19",
    "technology": "JavaScript",
    "category": "Web",
    "difficulty": "Medium",
    "question": "What is event bubbling?",
    "short": "An event triggered on a nested element can propagate upward through its ancestors.",
    "explanation": "Event bubbling enables event delegation and can be stopped with stopPropagation when appropriate.",
    "example": "document.querySelector(\"#list\").addEventListener(\"click\", e => {\n  if (e.target.matches(\"button\")) console.log(\"clicked\");\n});",
    "flow": "Target event → parent → ancestor listeners",
    "tags": [
      "events",
      "bubbling"
    ]
  },
  {
    "id": "js-20",
    "technology": "JavaScript",
    "category": "Web",
    "difficulty": "Medium",
    "question": "What is event delegation?",
    "short": "Event delegation handles events on a parent instead of attaching a listener to every child.",
    "explanation": "It relies on bubbling and is useful for dynamic lists because one listener can handle many current and future matching children.",
    "example": "list.addEventListener(\"click\", e => {\n  const button = e.target.closest(\"button\");\n  if (button) console.log(button.dataset.id);\n});",
    "flow": "Many children → one parent listener → identify target",
    "tags": [
      "delegation",
      "events"
    ]
  },
  {
    "id": "js-21",
    "technology": "JavaScript",
    "category": "Performance",
    "difficulty": "Medium",
    "question": "What is debounce?",
    "short": "Debounce waits until calls stop for a specified period before running the function.",
    "explanation": "It is useful for search inputs where you do not want an API request on every keystroke.",
    "example": "let timer;\nfunction search(value) {\n  clearTimeout(timer);\n  timer = setTimeout(() => fetch(`/search?q=${value}`), 300);\n}",
    "flow": "Calls arrive → reset timer → quiet period → execute",
    "tags": [
      "debounce",
      "performance"
    ]
  },
  {
    "id": "js-22",
    "technology": "JavaScript",
    "category": "Performance",
    "difficulty": "Medium",
    "question": "What is throttle?",
    "short": "Throttle limits a function to at most one execution per chosen interval.",
    "explanation": "It is useful for high-frequency events such as scroll or resize when regular updates are enough.",
    "example": "let ready = true;\nwindow.addEventListener(\"scroll\", () => {\n  if (!ready) return;\n  ready = false;\n  updateUI();\n  setTimeout(() => ready = true, 200);\n});",
    "flow": "Frequent calls → allow one → block interval → allow again",
    "tags": [
      "throttle",
      "performance"
    ]
  },
  {
    "id": "js-23",
    "technology": "JavaScript",
    "category": "Objects",
    "difficulty": "Medium",
    "question": "What are prototypes?",
    "short": "Objects in JavaScript can inherit properties and methods through a prototype chain.",
    "explanation": "If a property is not found on an object, JavaScript can look up its prototype and continue up the chain.",
    "example": "const animal = { eat() { console.log(\"eat\"); } };\nconst dog = Object.create(animal);\ndog.eat();",
    "flow": "Object lookup → own property? → prototype lookup → result",
    "tags": [
      "prototype",
      "inheritance"
    ]
  },
  {
    "id": "js-24",
    "technology": "JavaScript",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is the difference between null and undefined?",
    "short": "undefined usually means a value is absent or not assigned; null is an intentional empty value.",
    "explanation": "They represent different concepts even though both indicate no useful object value. Strict equality distinguishes them.",
    "example": "let a;\nlet b = null;\nconsole.log(a === undefined); // true\nconsole.log(b === null);      // true",
    "flow": "Variable state → undefined/null → explicit check",
    "tags": [
      "null",
      "undefined"
    ]
  },
  {
    "id": "js-25",
    "technology": "JavaScript",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is strict equality ===?",
    "short": "=== compares values without performing type coercion.",
    "explanation": "It is usually safer when you want both value and type to match. For objects it compares references, not deep contents.",
    "example": "console.log(5 === \"5\"); // false\nconsole.log(5 == \"5\");  // true",
    "flow": "Compare type + value → true/false",
    "tags": [
      "strict-equality"
    ]
  },
  {
    "id": "js-26",
    "technology": "JavaScript",
    "category": "Modules",
    "difficulty": "Easy",
    "question": "What are ES modules?",
    "short": "ES modules let JavaScript files explicitly export and import values.",
    "explanation": "Modules improve organization by making dependencies explicit. Modern browsers support module scripts and bundlers build on the same model.",
    "example": "// math.js\nexport const add = (a,b) => a+b;\n\n// app.js\nimport { add } from \"./math.js\";",
    "flow": "export → module boundary → import → use",
    "tags": [
      "modules",
      "import",
      "export"
    ]
  },
  {
    "id": "js-27",
    "technology": "JavaScript",
    "category": "Storage",
    "difficulty": "Easy",
    "question": "What is localStorage?",
    "short": "localStorage stores string data in the browser and persists across page reloads.",
    "explanation": "It is synchronous and suitable for small non-sensitive client-side preferences. Objects must be serialized to JSON.",
    "example": "localStorage.setItem(\"theme\", \"dark\");\nconst theme = localStorage.getItem(\"theme\");",
    "flow": "Value → string storage → reload → retrieve",
    "tags": [
      "localStorage"
    ]
  },
  {
    "id": "js-28",
    "technology": "JavaScript",
    "category": "Errors",
    "difficulty": "Medium",
    "question": "How do try/catch and throw work?",
    "short": "try/catch handles exceptions, while throw creates an exception intentionally.",
    "explanation": "Use throw when an operation cannot continue normally, and catch at a suitable boundary where you can recover or report the problem.",
    "example": "try {\n  if (!token) throw new Error(\"Missing token\");\n} catch (error) {\n  console.error(error.message);\n}",
    "flow": "Condition → throw → catch → handle",
    "tags": [
      "try",
      "throw"
    ]
  },
  {
    "id": "js-29",
    "technology": "JavaScript",
    "category": "Functions",
    "difficulty": "Medium",
    "question": "What is a higher-order function?",
    "short": "A higher-order function accepts a function, returns a function, or both.",
    "explanation": "Array methods such as map and filter are common examples because they accept callbacks.",
    "example": "function applyTwice(fn, value) {\n  return fn(fn(value));\n}\nconsole.log(applyTwice(x => x * 2, 3));",
    "flow": "Function passed → called → result transformed",
    "tags": [
      "higher-order",
      "callback"
    ]
  },
  {
    "id": "js-30",
    "technology": "JavaScript",
    "category": "Web",
    "difficulty": "Medium",
    "question": "What is JSON?",
    "short": "JSON is a text format commonly used to exchange structured data.",
    "explanation": "JSON.stringify converts compatible JavaScript data to JSON text, while JSON.parse converts JSON text back to JavaScript values.",
    "example": "const text = JSON.stringify({ name: \"Sam\" });\nconst user = JSON.parse(text);",
    "flow": "Object → stringify → JSON text → parse → object",
    "tags": [
      "JSON",
      "API"
    ]
  },
  {
    "id": "react-01",
    "technology": "React",
    "category": "Core",
    "difficulty": "Easy",
    "question": "What is React?",
    "short": "React is a JavaScript library for building user interfaces from components.",
    "explanation": "A React application is composed of reusable components. State and props determine what those components render.",
    "example": "function App() {\n  return <h1>Hello React</h1>;\n}",
    "flow": "Component → render → UI",
    "tags": [
      "components",
      "UI"
    ]
  },
  {
    "id": "react-02",
    "technology": "React",
    "category": "Components",
    "difficulty": "Easy",
    "question": "What is a component?",
    "short": "A component is a reusable piece of UI with its own rendering logic.",
    "explanation": "Modern React commonly uses function components. Components can receive props and manage state.",
    "example": "function Welcome({ name }) {\n  return <h2>Hello {name}</h2>;\n}",
    "flow": "Component function → props/state → JSX → UI",
    "tags": [
      "component",
      "function"
    ]
  },
  {
    "id": "react-03",
    "technology": "React",
    "category": "JSX",
    "difficulty": "Easy",
    "question": "What is JSX?",
    "short": "JSX is syntax that lets you write UI markup inside JavaScript.",
    "explanation": "JSX is transformed by the build tool into JavaScript calls. Expressions can be inserted using curly braces.",
    "example": "const name = \"Sameer\";\nreturn <h1>Hello {name}</h1>;",
    "flow": "JSX → transform → JavaScript → React elements",
    "tags": [
      "JSX"
    ]
  },
  {
    "id": "react-04",
    "technology": "React",
    "category": "Props",
    "difficulty": "Easy",
    "question": "What are props?",
    "short": "Props are read-only values passed from a parent to a child component.",
    "explanation": "They make components reusable and allow data to flow down the component tree.",
    "example": "function Card({ title }) {\n  return <h2>{title}</h2>;\n}\n<Card title=\"Java\" />",
    "flow": "Parent → props → child → render",
    "tags": [
      "props",
      "data-flow"
    ]
  },
  {
    "id": "react-05",
    "technology": "React",
    "category": "State",
    "difficulty": "Easy",
    "question": "What is useState?",
    "short": "useState gives a function component state that persists between renders.",
    "explanation": "The setter schedules an update. Do not mutate state directly; create the next value and pass it to the setter.",
    "example": "const [count, setCount] = useState(0);\n<button onClick={() => setCount(count + 1)}>{count}</button>",
    "flow": "Initial state → event → setter → re-render → new UI",
    "tags": [
      "useState",
      "state"
    ]
  },
  {
    "id": "react-06",
    "technology": "React",
    "category": "Hooks",
    "difficulty": "Medium",
    "question": "What is useEffect?",
    "short": "useEffect runs side-effect logic after React commits a render.",
    "explanation": "Typical uses include fetching data, subscriptions and syncing with external systems. Its dependency array determines when React re-runs the effect.",
    "example": "useEffect(() => {\n  document.title = `Count ${count}`;\n}, [count]);",
    "flow": "Render → commit → effect → dependency change → effect again",
    "tags": [
      "useEffect",
      "side-effect"
    ]
  },
  {
    "id": "react-07",
    "technology": "React",
    "category": "Hooks",
    "difficulty": "Medium",
    "question": "What does the dependency array in useEffect do?",
    "short": "It controls which changes cause an effect to run again.",
    "explanation": "With [] the effect normally runs after the initial mount. With [value], it runs after mount and when value changes. Omitting it runs after every render.",
    "example": "useEffect(() => {\n  fetchUser(userId);\n}, [userId]);",
    "flow": "Render → compare dependencies → run if changed",
    "tags": [
      "dependencies",
      "useEffect"
    ]
  },
  {
    "id": "react-08",
    "technology": "React",
    "category": "Events",
    "difficulty": "Easy",
    "question": "How do you handle events in React?",
    "short": "React uses event props such as onClick and onChange with functions.",
    "explanation": "Pass a function reference or callback. Avoid immediately calling the function during render unless that call is intentionally the result.",
    "example": "function Button() {\n  const handleClick = () => alert(\"Clicked\");\n  return <button onClick={handleClick}>Save</button>;\n}",
    "flow": "User action → React event → handler → state/UI update",
    "tags": [
      "events",
      "onClick"
    ]
  },
  {
    "id": "react-09",
    "technology": "React",
    "category": "Lists",
    "difficulty": "Easy",
    "question": "Why is key needed when rendering lists?",
    "short": "A key helps React identify which list item corresponds to which previous item.",
    "explanation": "Stable keys improve reconciliation when items are inserted, removed or reordered. Prefer a real unique ID rather than an array index when possible.",
    "example": "items.map(item => (\n  <li key={item.id}>{item.name}</li>\n))",
    "flow": "Array → map → key identifies item → reconcile efficiently",
    "tags": [
      "key",
      "lists"
    ]
  },
  {
    "id": "react-10",
    "technology": "React",
    "category": "Lists",
    "difficulty": "Easy",
    "question": "How do you render a list?",
    "short": "Use JavaScript array methods such as map to return elements for each item.",
    "explanation": "The returned elements should have stable keys.",
    "example": "const users = [{id:1,name:\"Sam\"},{id:2,name:\"Ali\"}];\nreturn users.map(user => <p key={user.id}>{user.name}</p>);",
    "flow": "Data array → map → elements → UI list",
    "tags": [
      "map",
      "render"
    ]
  },
  {
    "id": "react-11",
    "technology": "React",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What is a controlled component?",
    "short": "A controlled input gets its current value from React state.",
    "explanation": "onChange updates state, and the state value is passed back to the input. This makes the form value available to React logic.",
    "example": "const [name, setName] = useState(\"\");\n<input value={name} onChange={e => setName(e.target.value)} />",
    "flow": "Input → onChange → state → value prop → input",
    "tags": [
      "forms",
      "controlled"
    ]
  },
  {
    "id": "react-12",
    "technology": "React",
    "category": "Conditional Rendering",
    "difficulty": "Easy",
    "question": "How do you conditionally render in React?",
    "short": "Use normal JavaScript conditions such as ternaries, && or if statements.",
    "explanation": "The condition determines which React elements are returned.",
    "example": "return loading ? <Spinner /> : <Products />;",
    "flow": "Condition → choose branch → render UI",
    "tags": [
      "conditional",
      "ternary"
    ]
  },
  {
    "id": "react-13",
    "technology": "React",
    "category": "Data Fetching",
    "difficulty": "Medium",
    "question": "How do you fetch API data in React?",
    "short": "A common pattern is state for data/loading/error plus useEffect for the request.",
    "explanation": "Start loading, fetch the data, update state, and handle errors. Cleanup or cancellation may be needed when requests can outlive the component.",
    "example": "useEffect(() => {\n  setLoading(true);\n  fetch(\"/api/products\")\n    .then(r => r.json())\n    .then(setProducts)\n    .catch(setError)\n    .finally(() => setLoading(false));\n}, []);",
    "flow": "Mount → loading → request → success/error → render",
    "tags": [
      "fetch",
      "API"
    ]
  },
  {
    "id": "react-14",
    "technology": "React",
    "category": "Routing",
    "difficulty": "Easy",
    "question": "What is React Router used for?",
    "short": "React Router maps URLs to React components in a single-page application.",
    "explanation": "Routes define which UI should render for a path, and navigation changes the URL without a full page reload.",
    "example": "<Routes>\n  <Route path=\"/\" element={<Home />} />\n  <Route path=\"/products\" element={<Products />} />\n</Routes>",
    "flow": "URL → route match → component → UI",
    "tags": [
      "router",
      "Routes"
    ]
  },
  {
    "id": "react-15",
    "technology": "React",
    "category": "Routing",
    "difficulty": "Easy",
    "question": "What is useParams?",
    "short": "useParams reads dynamic route parameters.",
    "explanation": "For a route such as /products/:id, the hook gives access to the matched id value.",
    "example": "<Route path=\"/products/:id\" element={<Details />} />\n\nfunction Details() {\n  const { id } = useParams();\n  return <h1>{id}</h1>;\n}",
    "flow": "URL /:id → router match → params → component",
    "tags": [
      "useParams",
      "routing"
    ]
  },
  {
    "id": "react-16",
    "technology": "React",
    "category": "Routing",
    "difficulty": "Easy",
    "question": "What is useNavigate?",
    "short": "useNavigate lets code navigate to another route programmatically.",
    "explanation": "It is useful after login, form submission or other actions where navigation follows an event.",
    "example": "const navigate = useNavigate();\nconst login = () => {\n  // success\n  navigate(\"/home\");\n};",
    "flow": "Action → success → navigate → new route",
    "tags": [
      "useNavigate"
    ]
  },
  {
    "id": "react-17",
    "technology": "React",
    "category": "Context",
    "difficulty": "Medium",
    "question": "What is React Context?",
    "short": "Context lets components access shared values without passing props through every intermediate component.",
    "explanation": "Create a context, provide a value high in the tree, and consume it from descendants. It is useful for themes, auth state and other shared data.",
    "example": "const ThemeContext = createContext(\"light\");\n\n<ThemeContext value=\"dark\">\n  <App />\n</ThemeContext>",
    "flow": "Shared value → context → descendant reads value",
    "tags": [
      "Context",
      "global-state"
    ]
  },
  {
    "id": "react-18",
    "technology": "React",
    "category": "State",
    "difficulty": "Medium",
    "question": "Why should you not mutate React state directly?",
    "short": "Direct mutation can prevent React from seeing a meaningful state change and makes updates unpredictable.",
    "explanation": "Create a new object or array when updating immutable state, then pass the new reference to the setter.",
    "example": "const [user, setUser] = useState({name:\"Sam\"});\nsetUser(prev => ({ ...prev, name: \"Ali\" }));",
    "flow": "Old state → copy → change property → new state → render",
    "tags": [
      "immutability",
      "state"
    ]
  },
  {
    "id": "react-19",
    "technology": "React",
    "category": "Props",
    "difficulty": "Medium",
    "question": "What is prop drilling?",
    "short": "Prop drilling is passing data through components that do not need it just to reach a deeper component.",
    "explanation": "For deeply shared data, context or another state-management approach can reduce unnecessary intermediate props.",
    "example": "<App user={user} />\n  → <Layout user={user} />\n      → <Header user={user} />",
    "flow": "Parent → intermediate props → deeper child",
    "tags": [
      "prop-drilling"
    ]
  },
  {
    "id": "react-20",
    "technology": "React",
    "category": "Performance",
    "difficulty": "Medium",
    "question": "What is React.memo?",
    "short": "React.memo can skip re-rendering a component when its props have not changed.",
    "explanation": "It is a performance optimization, not something every component needs. It works best when a component is expensive and receives stable props.",
    "example": "const Card = React.memo(function Card({ product }) {\n  return <div>{product.title}</div>;\n});",
    "flow": "Parent render → compare props → same → may skip child render",
    "tags": [
      "memo",
      "performance"
    ]
  },
  {
    "id": "react-21",
    "technology": "React",
    "category": "Hooks",
    "difficulty": "Medium",
    "question": "What is useMemo?",
    "short": "useMemo caches a calculated value until its dependencies change.",
    "explanation": "Use it for expensive calculations when measurement shows the calculation is worth memoizing; it should not be used automatically for every expression.",
    "example": "const filtered = useMemo(\n  () => products.filter(p => p.price > min),\n  [products, min]\n);",
    "flow": "Dependencies → calculate → cache → reuse until change",
    "tags": [
      "useMemo",
      "performance"
    ]
  },
  {
    "id": "react-22",
    "technology": "React",
    "category": "Hooks",
    "difficulty": "Medium",
    "question": "What is useCallback?",
    "short": "useCallback caches a function reference until its dependencies change.",
    "explanation": "It can help when passing callbacks to memoized children or when a stable function identity is required.",
    "example": "const handleDelete = useCallback((id) => {\n  setItems(items => items.filter(x => x.id !== id));\n}, []);",
    "flow": "Create callback → cache reference → reuse → update when dependencies change",
    "tags": [
      "useCallback"
    ]
  },
  {
    "id": "react-23",
    "technology": "React",
    "category": "Architecture",
    "difficulty": "Easy",
    "question": "What is component composition?",
    "short": "Composition builds larger UIs by combining smaller components.",
    "explanation": "Instead of making one huge component, you pass children or other components into reusable containers.",
    "example": "function Card({ children }) {\n  return <section className=\"card\">{children}</section>;\n}\n<Card><h2>Java</h2></Card>",
    "flow": "Small components → combine → larger UI",
    "tags": [
      "composition",
      "children"
    ]
  },
  {
    "id": "react-24",
    "technology": "React",
    "category": "Architecture",
    "difficulty": "Easy",
    "question": "What is children in React?",
    "short": "children is the prop containing JSX placed between a component's opening and closing tags.",
    "explanation": "It makes wrapper components reusable because the wrapper controls layout while callers provide the content.",
    "example": "function Panel({ children }) {\n  return <div className=\"panel\">{children}</div>;\n}\n<Panel><p>Hello</p></Panel>",
    "flow": "Parent JSX → children prop → wrapper renders content",
    "tags": [
      "children",
      "composition"
    ]
  },
  {
    "id": "react-25",
    "technology": "React",
    "category": "State",
    "difficulty": "Medium",
    "question": "When should state be lifted up?",
    "short": "Lift state to the nearest common parent when multiple sibling components need the same source of truth.",
    "explanation": "The parent owns the state and passes values or event handlers down to the children.",
    "example": "function Parent() {\n  const [value, setValue] = useState(\"\");\n  return <><Input value={value} onChange={setValue}/><Preview value={value}/></>;\n}",
    "flow": "Shared state need → common parent owns it → props down",
    "tags": [
      "lifting-state"
    ]
  },
  {
    "id": "react-26",
    "technology": "React",
    "category": "Hooks",
    "difficulty": "Medium",
    "question": "What are the Rules of Hooks?",
    "short": "Hooks should be called at the top level of React functions and not conditionally or inside loops.",
    "explanation": "React relies on consistent hook call order between renders. Hooks should normally be used in function components or custom hooks.",
    "example": "function Component() {\n  const [count, setCount] = useState(0);\n  // do not put useState inside if/for\n  return <button onClick={() => setCount(count+1)}>{count}</button>;\n}",
    "flow": "Consistent render order → same hook positions → correct state",
    "tags": [
      "hooks",
      "rules"
    ]
  },
  {
    "id": "react-27",
    "technology": "React",
    "category": "Custom Hooks",
    "difficulty": "Medium",
    "question": "What is a custom hook?",
    "short": "A custom hook is a reusable function whose name starts with use and that can call other hooks.",
    "explanation": "It extracts stateful logic so multiple components can share the logic without sharing UI.",
    "example": "function useOnline() {\n  const [online, setOnline] = useState(navigator.onLine);\n  return online;\n}",
    "flow": "Reusable logic → custom hook → component consumes state/behavior",
    "tags": [
      "custom-hook"
    ]
  },
  {
    "id": "react-28",
    "technology": "React",
    "category": "Forms",
    "difficulty": "Medium",
    "question": "How do you validate a form in React?",
    "short": "Keep form values in state and run validation before submission.",
    "explanation": "A validation function can return field errors. The UI renders those errors and submission proceeds only when the data is valid.",
    "example": "function validate(email) {\n  if (!email.includes(\"@\")) return \"Invalid email\";\n  return \"\";\n}",
    "flow": "Input → state → validate → errors or submit",
    "tags": [
      "forms",
      "validation"
    ]
  },
  {
    "id": "react-29",
    "technology": "React",
    "category": "Authentication",
    "difficulty": "Medium",
    "question": "How does a protected route work?",
    "short": "A protected route checks authentication before rendering private content.",
    "explanation": "If a token or authenticated user is absent, the route redirects to login; otherwise it renders the requested page.",
    "example": "function ProtectedRoute({ children }) {\n  const token = Cookies.get(\"jwt_token\");\n  return token ? children : <Navigate to=\"/login\" replace />;\n}",
    "flow": "Request private route → auth check → allow or redirect",
    "tags": [
      "auth",
      "protected-route"
    ]
  },
  {
    "id": "react-30",
    "technology": "React",
    "category": "State",
    "difficulty": "Medium",
    "question": "How can you persist React state after refresh?",
    "short": "Store serializable state in browser storage and initialize React state from that storage.",
    "explanation": "Write to localStorage when the state changes and parse it when the app starts. For larger apps, a backend can persist user data instead.",
    "example": "const [theme, setTheme] = useState(\n  () => localStorage.getItem(\"theme\") || \"light\"\n);\nuseEffect(() => localStorage.setItem(\"theme\", theme), [theme]);",
    "flow": "Initial load → read storage → state → update → save",
    "tags": [
      "localStorage",
      "persistence"
    ]
  },
  {
    "id": "spring-01",
    "technology": "Spring Boot",
    "category": "Core",
    "difficulty": "Easy",
    "question": "What is Spring Boot?",
    "short": "Spring Boot simplifies building production-ready Spring applications with sensible defaults and auto-configuration.",
    "explanation": "It reduces configuration needed for common applications and commonly provides embedded web servers, starter dependencies and operational features.",
    "example": "@SpringBootApplication\npublic class App {\n  public static void main(String[] args) {\n    SpringApplication.run(App.class, args);\n  }\n}",
    "flow": "Start application → Spring Boot → create context → run server",
    "tags": [
      "Spring Boot"
    ]
  },
  {
    "id": "spring-02",
    "technology": "Spring Boot",
    "category": "Core",
    "difficulty": "Easy",
    "question": "What is dependency injection?",
    "short": "Dependency injection gives a class the objects it needs instead of making them itself.",
    "explanation": "Spring creates and manages beans, then supplies dependencies. Constructor injection makes required dependencies explicit.",
    "example": "@Service\nclass OrderService {\n  private final PaymentService payment;\n  OrderService(PaymentService payment) {\n    this.payment = payment;\n  }\n}",
    "flow": "Bean creation → dependency resolution → constructor injection",
    "tags": [
      "DI",
      "beans"
    ]
  },
  {
    "id": "spring-03",
    "technology": "Spring Boot",
    "category": "Core",
    "difficulty": "Easy",
    "question": "What is IoC?",
    "short": "Inversion of Control means the framework controls object creation and lifecycle instead of application code doing everything itself.",
    "explanation": "Spring's container creates beans, wires dependencies and manages their lifecycle according to configuration and annotations.",
    "example": "ApplicationContext context = SpringApplication.run(App.class, args);\nOrderService service = context.getBean(OrderService.class);",
    "flow": "Application → container → creates/wires objects → application uses them",
    "tags": [
      "IoC",
      "container"
    ]
  },
  {
    "id": "spring-04",
    "technology": "Spring Boot",
    "category": "Core",
    "difficulty": "Easy",
    "question": "What is a Spring bean?",
    "short": "A bean is an object managed by the Spring IoC container.",
    "explanation": "Beans can be discovered through component scanning or declared with @Bean methods. Spring manages their dependencies and lifecycle.",
    "example": "@Service\nclass UserService {\n}\n\n@Autowired\nUserService service;",
    "flow": "Class → component scanning → bean → container management",
    "tags": [
      "bean",
      "component"
    ]
  },
  {
    "id": "spring-05",
    "technology": "Spring Boot",
    "category": "Core",
    "difficulty": "Easy",
    "question": "What does @Component do?",
    "short": "@Component marks a class as a candidate for component scanning and bean registration.",
    "explanation": "Specialized annotations such as @Service and @Repository are commonly used for clearer intent while still representing Spring-managed components.",
    "example": "@Component\nclass EmailFormatter {\n  String format(String text) { return text.trim(); }\n}",
    "flow": "Scan → detect component → register bean",
    "tags": [
      "@Component"
    ]
  },
  {
    "id": "spring-06",
    "technology": "Spring Boot",
    "category": "Core",
    "difficulty": "Easy",
    "question": "What is @Service?",
    "short": "@Service identifies a class that contains application or business service logic.",
    "explanation": "It is a specialization of @Component that communicates intent to other developers.",
    "example": "@Service\nclass UserService {\n  public User findUser(long id) { return null; }\n}",
    "flow": "Service class → bean registration → controller calls service",
    "tags": [
      "@Service"
    ]
  },
  {
    "id": "spring-07",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Easy",
    "question": "What is @RestController?",
    "short": "@RestController is commonly used for REST endpoints whose return values are written to the HTTP response body.",
    "explanation": "It combines controller behavior with response-body semantics for handler methods.",
    "example": "@RestController\nclass UserController {\n  @GetMapping(\"/users\")\n  List<User> users() { return service.findAll(); }\n}",
    "flow": "HTTP request → controller → service → response body",
    "tags": [
      "@RestController",
      "REST"
    ]
  },
  {
    "id": "spring-08",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Easy",
    "question": "What is @GetMapping?",
    "short": "@GetMapping maps HTTP GET requests to a controller method.",
    "explanation": "Use it for retrieving resources. Similar annotations exist for POST, PUT, PATCH and DELETE.",
    "example": "@GetMapping(\"/users/{id}\")\nUser getUser(@PathVariable long id) {\n  return service.findById(id);\n}",
    "flow": "GET URL → route match → method → response",
    "tags": [
      "@GetMapping"
    ]
  },
  {
    "id": "spring-09",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Easy",
    "question": "What is @PathVariable?",
    "short": "@PathVariable reads a value from a URI path segment.",
    "explanation": "For /users/42, a mapping such as /users/{id} can bind 42 to the method parameter.",
    "example": "@GetMapping(\"/users/{id}\")\nUser get(@PathVariable long id) {\n  return service.findById(id);\n}",
    "flow": "URL /{id} → route → parameter binding → method",
    "tags": [
      "@PathVariable"
    ]
  },
  {
    "id": "spring-10",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Easy",
    "question": "What is @RequestParam?",
    "short": "@RequestParam reads a query parameter from the URL.",
    "explanation": "For /users?page=2, a controller can bind the page value to a method parameter.",
    "example": "@GetMapping(\"/users\")\nList<User> users(@RequestParam int page) {\n  return service.page(page);\n}",
    "flow": "Query string → parameter binding → controller method",
    "tags": [
      "@RequestParam"
    ]
  },
  {
    "id": "spring-11",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Easy",
    "question": "What is @RequestBody?",
    "short": "@RequestBody maps an HTTP request body to a Java object.",
    "explanation": "For JSON APIs, Spring's message converters commonly deserialize JSON into the requested Java type.",
    "example": "@PostMapping(\"/users\")\nUser create(@RequestBody User user) {\n  return service.save(user);\n}",
    "flow": "JSON body → converter → Java object → method",
    "tags": [
      "@RequestBody",
      "JSON"
    ]
  },
  {
    "id": "spring-12",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Easy",
    "question": "What is @PostMapping?",
    "short": "@PostMapping maps HTTP POST requests to a controller method.",
    "explanation": "POST is commonly used when creating a new resource or triggering a command that sends data in the request body.",
    "example": "@PostMapping(\"/users\")\nUser create(@RequestBody User user) {\n  return service.save(user);\n}",
    "flow": "POST → route match → validate/process → response",
    "tags": [
      "@PostMapping"
    ]
  },
  {
    "id": "spring-13",
    "technology": "Spring Boot",
    "category": "Architecture",
    "difficulty": "Medium",
    "question": "Why use controller-service-repository layers?",
    "short": "The layers separate HTTP concerns, business logic and data access.",
    "explanation": "Controllers handle transport, services coordinate business rules, and repositories interact with persistence. The exact architecture can vary by application.",
    "example": "Controller → UserService → UserRepository\n\n@GetMapping(\"/users\")\n// controller delegates to service",
    "flow": "HTTP → controller → service → repository → data",
    "tags": [
      "architecture",
      "layers"
    ]
  },
  {
    "id": "spring-14",
    "technology": "Spring Boot",
    "category": "Data",
    "difficulty": "Easy",
    "question": "What is Spring Data JPA?",
    "short": "Spring Data JPA provides repository abstractions for working with JPA entities.",
    "explanation": "It can generate implementations for common repository methods, reducing boilerplate for standard CRUD operations.",
    "example": "interface UserRepository extends JpaRepository<User, Long> {\n  List<User> findByName(String name);\n}",
    "flow": "Repository interface → Spring Data → generated implementation → database",
    "tags": [
      "JPA",
      "repository"
    ]
  },
  {
    "id": "spring-15",
    "technology": "Spring Boot",
    "category": "Data",
    "difficulty": "Easy",
    "question": "What is an entity?",
    "short": "An entity is a Java object mapped to persistent data by JPA.",
    "explanation": "@Entity marks a class as a JPA entity, and @Id identifies its primary key.",
    "example": "@Entity\nclass User {\n  @Id\n  @GeneratedValue\n  private Long id;\n  private String name;\n}",
    "flow": "Class → @Entity mapping → table/columns → persistence",
    "tags": [
      "@Entity",
      "JPA"
    ]
  },
  {
    "id": "spring-16",
    "technology": "Spring Boot",
    "category": "Data",
    "difficulty": "Medium",
    "question": "What is JpaRepository?",
    "short": "JpaRepository is a Spring Data interface that provides common CRUD and pagination operations.",
    "explanation": "By extending it, an application can get methods such as save, findById, findAll and deleteById.",
    "example": "interface ProductRepository extends JpaRepository<Product, Long> {\n}",
    "flow": "Interface → Spring Data → CRUD implementation",
    "tags": [
      "JpaRepository",
      "CRUD"
    ]
  },
  {
    "id": "spring-17",
    "technology": "Spring Boot",
    "category": "Core",
    "difficulty": "Medium",
    "question": "What is constructor injection?",
    "short": "Constructor injection passes required dependencies through a class constructor.",
    "explanation": "It makes dependencies explicit and allows the object to be created only when required dependencies are available.",
    "example": "@Service\nclass ReportService {\n  private final UserRepository repo;\n  ReportService(UserRepository repo) { this.repo = repo; }\n}",
    "flow": "Container → resolve dependency → constructor → ready bean",
    "tags": [
      "constructor-injection"
    ]
  },
  {
    "id": "spring-18",
    "technology": "Spring Boot",
    "category": "Configuration",
    "difficulty": "Easy",
    "question": "What is application.properties?",
    "short": "It is a common configuration file for Spring Boot applications.",
    "explanation": "It can hold values such as server settings, database URLs and application-specific properties. Sensitive production secrets should be managed securely.",
    "example": "server.port=8081\nspring.datasource.url=jdbc:mysql://localhost/app",
    "flow": "Configuration file → property binding → application behavior",
    "tags": [
      "properties",
      "configuration"
    ]
  },
  {
    "id": "spring-19",
    "technology": "Spring Boot",
    "category": "Configuration",
    "difficulty": "Medium",
    "question": "What are profiles in Spring?",
    "short": "Profiles allow different configuration or beans for different environments.",
    "explanation": "For example, development and production can use different database settings without changing application code.",
    "example": "@Profile(\"dev\")\n@Bean\nDataSource devDataSource() { ... }",
    "flow": "Active profile → matching config/beans → environment behavior",
    "tags": [
      "profiles",
      "environment"
    ]
  },
  {
    "id": "spring-20",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Medium",
    "question": "How do you handle exceptions globally?",
    "short": "@ControllerAdvice can centralize exception handling across controllers.",
    "explanation": "Exception handler methods can translate Java exceptions into consistent HTTP responses.",
    "example": "@RestControllerAdvice\nclass ApiErrors {\n  @ExceptionHandler(UserNotFoundException.class)\n  ResponseEntity<?> handle() {\n    return ResponseEntity.notFound().build();\n  }\n}",
    "flow": "Controller throws → advice catches → HTTP error response",
    "tags": [
      "exception",
      "ControllerAdvice"
    ]
  },
  {
    "id": "spring-21",
    "technology": "Spring Boot",
    "category": "Validation",
    "difficulty": "Easy",
    "question": "What is validation with @Valid?",
    "short": "@Valid triggers Bean Validation rules on request data when configured.",
    "explanation": "Annotations such as @NotBlank and @Email describe constraints. Invalid input can be returned as a client error.",
    "example": "record UserRequest(@NotBlank String name, @Email String email) {}\n\n@PostMapping(\"/users\")\nvoid create(@Valid @RequestBody UserRequest req) {}",
    "flow": "JSON → bind → validate → accept or validation error",
    "tags": [
      "@Valid",
      "validation"
    ]
  },
  {
    "id": "spring-22",
    "technology": "Spring Boot",
    "category": "Web",
    "difficulty": "Medium",
    "question": "What is ResponseEntity?",
    "short": "ResponseEntity lets a controller explicitly control the HTTP status, headers and body.",
    "explanation": "It is useful when different outcomes need different response metadata.",
    "example": "return ResponseEntity\n  .status(HttpStatus.CREATED)\n  .body(savedUser);",
    "flow": "Service result → choose status/headers/body → HTTP response",
    "tags": [
      "ResponseEntity",
      "HTTP"
    ]
  },
  {
    "id": "spring-23",
    "technology": "Spring Boot",
    "category": "Security",
    "difficulty": "Medium",
    "question": "What is authentication vs authorization?",
    "short": "Authentication verifies who a user is; authorization determines what that user is allowed to do.",
    "explanation": "A typical API authenticates a credential/token and then checks roles or permissions before allowing protected operations.",
    "example": "if (authenticated(token)) {\n  if (hasRole(\"ADMIN\")) deleteUser();\n}",
    "flow": "Credentials → authentication → identity → authorization → resource",
    "tags": [
      "security",
      "auth"
    ]
  },
  {
    "id": "spring-24",
    "technology": "Spring Boot",
    "category": "REST",
    "difficulty": "Easy",
    "question": "What is REST?",
    "short": "REST is an architectural style commonly used for resource-oriented HTTP APIs.",
    "explanation": "Resources are identified by URLs and HTTP methods communicate operations. Good REST APIs use meaningful status codes and representations.",
    "example": "GET /users/42\nPOST /users\nPUT /users/42\nDELETE /users/42",
    "flow": "Client → HTTP method + resource URL → server → representation/status",
    "tags": [
      "REST",
      "HTTP"
    ]
  },
  {
    "id": "spring-25",
    "technology": "Spring Boot",
    "category": "Testing",
    "difficulty": "Medium",
    "question": "What is unit testing in Spring applications?",
    "short": "Unit tests verify a small piece of logic in isolation, usually without starting the full application.",
    "explanation": "A service can be tested with mocked dependencies. This makes business logic tests fast and focused.",
    "example": "@Test\nvoid calculatesTotal() {\n  assertEquals(120, service.total(100, 20));\n}",
    "flow": "Arrange → act → assert",
    "tags": [
      "testing",
      "unit"
    ]
  },
  {
    "id": "spring-26",
    "technology": "Spring Boot",
    "category": "Testing",
    "difficulty": "Medium",
    "question": "What is @SpringBootTest?",
    "short": "@SpringBootTest loads a Spring application context for integration-style tests.",
    "explanation": "It is useful when you need to test how multiple Spring-managed components work together, though it is heavier than a plain unit test.",
    "example": "@SpringBootTest\nclass AppTest {\n  @Test void contextLoads() {}\n}",
    "flow": "Test → start Spring context → wire beans → execute test",
    "tags": [
      "@SpringBootTest"
    ]
  },
  {
    "id": "spring-27",
    "technology": "Spring Boot",
    "category": "Actuator",
    "difficulty": "Easy",
    "question": "What is Spring Boot Actuator?",
    "short": "Actuator provides operational endpoints and features for monitoring and managing an application.",
    "explanation": "Endpoints can expose health and other metrics depending on configuration and security settings.",
    "example": "// dependency: spring-boot-starter-actuator\nGET /actuator/health",
    "flow": "Application → actuator → health/metrics endpoint",
    "tags": [
      "Actuator",
      "monitoring"
    ]
  },
  {
    "id": "spring-28",
    "technology": "Spring Boot",
    "category": "Data",
    "difficulty": "Medium",
    "question": "What is a transaction?",
    "short": "A transaction groups database operations so they follow defined atomicity and consistency rules.",
    "explanation": "With @Transactional, Spring can manage transaction boundaries around a method when used with a suitable transaction manager.",
    "example": "@Transactional\npublic void transfer(long from, long to, double amount) {\n  debit(from, amount);\n  credit(to, amount);\n}",
    "flow": "Begin → operations → commit; failure → rollback",
    "tags": [
      "@Transactional",
      "database"
    ]
  },
  {
    "id": "spring-29",
    "technology": "Spring Boot",
    "category": "REST",
    "difficulty": "Medium",
    "question": "What is CORS?",
    "short": "CORS controls which browser origins may make cross-origin requests to a server.",
    "explanation": "A backend can configure allowed origins, methods and headers. CORS is a browser security mechanism, not authentication.",
    "example": "@CrossOrigin(origins = \"http://localhost:5173\")\n@GetMapping(\"/users\")\nList<User> users() { return service.findAll(); }",
    "flow": "Browser origin → CORS policy → allow/deny browser access",
    "tags": [
      "CORS",
      "browser"
    ]
  },
  {
    "id": "spring-30",
    "technology": "Spring Boot",
    "category": "Architecture",
    "difficulty": "Medium",
    "question": "What is loose coupling?",
    "short": "Loose coupling means components depend on stable abstractions or contracts rather than concrete implementations.",
    "explanation": "Dependency injection and interfaces can reduce direct dependencies, making code easier to replace and test.",
    "example": "interface PaymentGateway {\n  void pay(double amount);\n}\nclass CheckoutService {\n  CheckoutService(PaymentGateway gateway) {}\n}",
    "flow": "Interface → inject implementation → service remains independent",
    "tags": [
      "coupling",
      "interfaces"
    ]
  },
  {
    "id": "html-01",
    "technology": "HTML",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is HTML?",
    "short": "HTML describes the structure and meaning of content on a web page.",
    "explanation": "The browser parses HTML into a document tree that CSS can style and JavaScript can manipulate.",
    "example": "<!doctype html>\n<html>\n  <body><h1>Hello</h1></body>\n</html>",
    "flow": "HTML source → parse → DOM → browser renders",
    "tags": [
      "HTML",
      "DOM"
    ]
  },
  {
    "id": "html-02",
    "technology": "HTML",
    "category": "Semantic",
    "difficulty": "Easy",
    "question": "What is semantic HTML?",
    "short": "Semantic elements describe the purpose of their content.",
    "explanation": "Elements such as header, nav, main, article and footer communicate structure more clearly than generic div elements.",
    "example": "<main>\n  <article>\n    <h1>Interview Question</h1>\n    <p>Answer...</p>\n  </article>\n</main>",
    "flow": "Content → semantic element → meaningful document structure",
    "tags": [
      "semantic",
      "HTML5"
    ]
  },
  {
    "id": "html-03",
    "technology": "HTML",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "What is the difference between div and span?",
    "short": "div is a generic block-level container; span is a generic inline container.",
    "explanation": "Neither adds semantic meaning. Use them when no more appropriate semantic element exists.",
    "example": "<div class=\"card\">\n  <span class=\"price\">₹500</span>\n</div>",
    "flow": "Content → generic container → CSS/JS hooks",
    "tags": [
      "div",
      "span"
    ]
  },
  {
    "id": "html-04",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What is the label element used for?",
    "short": "label associates text with a form control and improves usability and accessibility.",
    "explanation": "Using for with an input id lets clicking the label focus or activate the control.",
    "example": "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\">",
    "flow": "Label → associated control → clearer input interaction",
    "tags": [
      "label",
      "forms"
    ]
  },
  {
    "id": "html-05",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What is the difference between id and class?",
    "short": "id identifies one element in a document; class represents a reusable group of elements.",
    "explanation": "An id should be unique in the document. Classes are commonly used for styling and selecting multiple elements.",
    "example": "<h1 id=\"title\">Hello</h1>\n<p class=\"muted\">Text</p>\n<p class=\"muted\">More text</p>",
    "flow": "Element → id/class → CSS/JS selection",
    "tags": [
      "id",
      "class"
    ]
  },
  {
    "id": "html-06",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What are input types?",
    "short": "The type attribute tells the browser what kind of input a control accepts.",
    "explanation": "Common types include text, email, password, number, date, checkbox and radio. Browsers can provide appropriate controls and validation.",
    "example": "<input type=\"email\" name=\"email\">\n<input type=\"password\" name=\"password\">",
    "flow": "Input type → browser behavior → user value",
    "tags": [
      "input",
      "forms"
    ]
  },
  {
    "id": "html-07",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What is the difference between radio and checkbox?",
    "short": "Radio buttons choose one option from a group; checkboxes allow independent selections.",
    "explanation": "Radio inputs share the same name when they represent one choice. Each checkbox can be selected independently.",
    "example": "<input type=\"radio\" name=\"role\" value=\"dev\"> Developer\n<input type=\"radio\" name=\"role\" value=\"qa\"> QA\n\n<input type=\"checkbox\" name=\"terms\"> Accept",
    "flow": "User choice → control state → form value",
    "tags": [
      "radio",
      "checkbox"
    ]
  },
  {
    "id": "html-08",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What does the form element do?",
    "short": "form groups controls that can be submitted as a unit.",
    "explanation": "Its action and method can describe where and how data is submitted, though JavaScript applications often intercept submit events.",
    "example": "<form action=\"/login\" method=\"post\">\n  <input name=\"email\">\n  <button type=\"submit\">Login</button>\n</form>",
    "flow": "Controls → submit → form data → server/handler",
    "tags": [
      "form",
      "submit"
    ]
  },
  {
    "id": "html-09",
    "technology": "HTML",
    "category": "Accessibility",
    "difficulty": "Medium",
    "question": "What is alt text?",
    "short": "The alt attribute provides a text alternative for an image.",
    "explanation": "It helps users who cannot see the image and can be useful when an image fails to load. Decorative images can use an empty alt value.",
    "example": "<img src=\"profile.jpg\" alt=\"Sameer smiling\">",
    "flow": "Image → alt description → accessible alternative",
    "tags": [
      "alt",
      "accessibility"
    ]
  },
  {
    "id": "html-10",
    "technology": "HTML",
    "category": "Media",
    "difficulty": "Easy",
    "question": "How do you add audio and video?",
    "short": "HTML provides audio and video elements for media playback.",
    "explanation": "Controls can be enabled and source elements can provide media files in supported formats.",
    "example": "<video controls width=\"400\">\n  <source src=\"demo.mp4\" type=\"video/mp4\">\n</video>",
    "flow": "Media element → source → browser media player",
    "tags": [
      "video",
      "audio"
    ]
  },
  {
    "id": "html-11",
    "technology": "HTML",
    "category": "Links",
    "difficulty": "Easy",
    "question": "What is the anchor tag?",
    "short": "The a element creates a hyperlink.",
    "explanation": "The href attribute specifies the destination. Links can point to pages, files, fragments or other URLs.",
    "example": "<a href=\"/about\">About</a>",
    "flow": "Anchor → href → navigation",
    "tags": [
      "a",
      "href"
    ]
  },
  {
    "id": "html-12",
    "technology": "HTML",
    "category": "Images",
    "difficulty": "Easy",
    "question": "What is the difference between src and href?",
    "short": "src specifies a resource embedded or loaded by an element; href specifies a referenced destination/resource.",
    "explanation": "Images and scripts commonly use src, while anchors and linked stylesheets use href.",
    "example": "<img src=\"photo.jpg\" alt=\"Photo\">\n<a href=\"/about\">About</a>",
    "flow": "Element → attribute → resource/destination",
    "tags": [
      "src",
      "href"
    ]
  },
  {
    "id": "html-13",
    "technology": "HTML",
    "category": "Tables",
    "difficulty": "Easy",
    "question": "How do you create a table?",
    "short": "HTML tables represent tabular data using rows and cells.",
    "explanation": "Use table, thead, tbody, tr, th and td to communicate table structure clearly.",
    "example": "<table>\n  <thead><tr><th>Name</th><th>Score</th></tr></thead>\n  <tbody><tr><td>Sam</td><td>90</td></tr></tbody>\n</table>",
    "flow": "Table → row → header/data cells → tabular display",
    "tags": [
      "table",
      "thead",
      "tbody"
    ]
  },
  {
    "id": "html-14",
    "technology": "HTML",
    "category": "Tables",
    "difficulty": "Medium",
    "question": "What is colspan?",
    "short": "colspan makes a cell span multiple columns.",
    "explanation": "It is useful when one cell represents a value across adjacent columns.",
    "example": "<tr>\n  <td colspan=\"2\">Total</td>\n</tr>",
    "flow": "Cell → colspan → occupies multiple columns",
    "tags": [
      "colspan",
      "table"
    ]
  },
  {
    "id": "html-15",
    "technology": "HTML",
    "category": "Tables",
    "difficulty": "Medium",
    "question": "What is rowspan?",
    "short": "rowspan makes a cell span multiple rows.",
    "explanation": "It is useful when a value applies to several consecutive rows.",
    "example": "<tr><td rowspan=\"2\">Java</td><td>OOP</td></tr>\n<tr><td>Collections</td></tr>",
    "flow": "Cell → rowspan → occupies multiple rows",
    "tags": [
      "rowspan",
      "table"
    ]
  },
  {
    "id": "html-16",
    "technology": "HTML",
    "category": "Basics",
    "difficulty": "Easy",
    "question": "Why is the viewport meta tag used?",
    "short": "It tells mobile browsers how to size and scale the page viewport.",
    "explanation": "The common responsive setting uses width=device-width and an initial scale of 1.",
    "example": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
    "flow": "Device → viewport configuration → responsive layout",
    "tags": [
      "viewport",
      "responsive"
    ]
  },
  {
    "id": "html-17",
    "technology": "HTML",
    "category": "Document",
    "difficulty": "Easy",
    "question": "What is <!DOCTYPE html>?",
    "short": "It tells the browser to use standards mode for modern HTML.",
    "explanation": "It is placed at the beginning of an HTML document and is not an HTML element.",
    "example": "<!DOCTYPE html>\n<html lang=\"en\">...</html>",
    "flow": "Doctype → standards mode → parse document",
    "tags": [
      "doctype"
    ]
  },
  {
    "id": "html-18",
    "technology": "HTML",
    "category": "Accessibility",
    "difficulty": "Medium",
    "question": "Why is lang attribute important?",
    "short": "The lang attribute identifies the primary language of a document or section.",
    "explanation": "Assistive technologies and other tools can use it to select pronunciation and language-specific behavior.",
    "example": "<html lang=\"en\">\n  <body>...</body>\n</html>",
    "flow": "Document → language metadata → assistive/tool behavior",
    "tags": [
      "lang",
      "accessibility"
    ]
  },
  {
    "id": "html-19",
    "technology": "HTML",
    "category": "Structure",
    "difficulty": "Easy",
    "question": "What is the difference between head and body?",
    "short": "head contains document metadata/resources; body contains visible page content.",
    "explanation": "The head can include title, meta tags, stylesheets and other metadata. The body contains the UI users interact with.",
    "example": "<head>\n  <title>InterviewPrep</title>\n</head>\n<body>\n  <h1>Questions</h1>\n</body>",
    "flow": "HTML document → head metadata + body content",
    "tags": [
      "head",
      "body"
    ]
  },
  {
    "id": "html-20",
    "technology": "HTML",
    "category": "Script",
    "difficulty": "Medium",
    "question": "Where should scripts be loaded?",
    "short": "Scripts can be loaded in different places depending on requirements, with defer commonly used for external scripts that should not block HTML parsing.",
    "explanation": "defer scripts download during parsing and execute after parsing, preserving document order among deferred scripts.",
    "example": "<script src=\"app.js\" defer></script>",
    "flow": "HTML parsing → download script → finish parse → execute",
    "tags": [
      "script",
      "defer"
    ]
  },
  {
    "id": "html-21",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What is the required attribute?",
    "short": "required asks the browser to prevent normal form submission when the control has no value.",
    "explanation": "It provides built-in constraint validation before submission.",
    "example": "<input type=\"email\" required>\n<button type=\"submit\">Submit</button>",
    "flow": "Submit → browser validation → valid submit or error",
    "tags": [
      "required",
      "validation"
    ]
  },
  {
    "id": "html-22",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Medium",
    "question": "What is placeholder?",
    "short": "placeholder provides a short hint about the expected input.",
    "explanation": "It is not a replacement for a label because it disappears when the user types and may have accessibility limitations.",
    "example": "<input placeholder=\"Enter your email\">",
    "flow": "Input empty → hint shown → user types → hint disappears",
    "tags": [
      "placeholder",
      "forms"
    ]
  },
  {
    "id": "html-23",
    "technology": "HTML",
    "category": "Accessibility",
    "difficulty": "Medium",
    "question": "What is ARIA?",
    "short": "ARIA provides attributes that communicate roles, states and properties to assistive technologies when native HTML semantics are insufficient.",
    "explanation": "Prefer native semantic HTML first. ARIA can supplement custom interactive widgets when needed.",
    "example": "<button aria-label=\"Close dialog\">×</button>",
    "flow": "Native semantics → if insufficient → ARIA metadata",
    "tags": [
      "ARIA",
      "accessibility"
    ]
  },
  {
    "id": "html-24",
    "technology": "HTML",
    "category": "Lists",
    "difficulty": "Easy",
    "question": "What is the difference between ul and ol?",
    "short": "ul represents an unordered list; ol represents an ordered list.",
    "explanation": "Use ul when order does not matter and ol when sequence or ranking matters.",
    "example": "<ul><li>Java</li><li>React</li></ul>\n<ol><li>Open</li><li>Submit</li></ol>",
    "flow": "List → ordered/unordered → list items",
    "tags": [
      "ul",
      "ol"
    ]
  },
  {
    "id": "html-25",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Easy",
    "question": "What is button type?",
    "short": "The type attribute controls a button's form behavior.",
    "explanation": "submit submits a form, reset resets controls, and button has no default form submission behavior.",
    "example": "<form>\n  <button type=\"submit\">Save</button>\n  <button type=\"button\">Preview</button>\n</form>",
    "flow": "Button type → browser behavior → action",
    "tags": [
      "button",
      "submit"
    ]
  },
  {
    "id": "html-26",
    "technology": "HTML",
    "category": "Links",
    "difficulty": "Medium",
    "question": "What does target=\"_blank\" do?",
    "short": "It opens a link in a new browsing context such as a new tab/window, depending on the browser.",
    "explanation": "When opening external content this way, rel=\"noopener\" is commonly used to prevent the opened page from getting a reference to the opener.",
    "example": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">Open</a>",
    "flow": "Click → new browsing context → destination",
    "tags": [
      "target",
      "noopener"
    ]
  },
  {
    "id": "html-27",
    "technology": "HTML",
    "category": "Semantics",
    "difficulty": "Easy",
    "question": "What is the main element?",
    "short": "main identifies the dominant content of the document.",
    "explanation": "A page should normally have one main element representing the primary content, excluding repeated navigation or footer content.",
    "example": "<main>\n  <h1>Interview Questions</h1>\n</main>",
    "flow": "Page → main landmark → primary content",
    "tags": [
      "main",
      "semantic"
    ]
  },
  {
    "id": "html-28",
    "technology": "HTML",
    "category": "Semantics",
    "difficulty": "Easy",
    "question": "What are header and footer used for?",
    "short": "They identify introductory and concluding content for a page or section.",
    "explanation": "A header can contain branding or navigation; a footer can contain related information such as copyright or links.",
    "example": "<header><nav>...</nav></header>\n<main>...</main>\n<footer>...</footer>",
    "flow": "Document/section → header → content → footer",
    "tags": [
      "header",
      "footer"
    ]
  },
  {
    "id": "html-29",
    "technology": "HTML",
    "category": "Forms",
    "difficulty": "Medium",
    "question": "What is autocomplete?",
    "short": "autocomplete lets the browser help fill known form values.",
    "explanation": "It can improve usability and can be configured for fields such as email, name, address and credentials.",
    "example": "<input name=\"email\" autocomplete=\"email\">",
    "flow": "Field metadata → browser recognizes field → suggests/fills",
    "tags": [
      "autocomplete",
      "forms"
    ]
  },
  {
    "id": "html-30",
    "technology": "HTML",
    "category": "Performance",
    "difficulty": "Medium",
    "question": "How can HTML help page performance?",
    "short": "Good HTML can reduce unnecessary resources and allow browsers to discover important resources efficiently.",
    "explanation": "Use appropriate image dimensions/formats, lazy-load non-critical images, defer non-critical scripts and keep markup simple.",
    "example": "<img src=\"hero.webp\" alt=\"Hero\" width=\"800\" height=\"450\" loading=\"lazy\">\n<script src=\"app.js\" defer></script>",
    "flow": "HTML hints → browser prioritizes resources → faster rendering",
    "tags": [
      "performance",
      "lazy-loading"
    ]
  }
];

export const technologies = [
  { name: "Java", icon: "☕", description: "Core Java, OOP, Collections, Exceptions and Concurrency" },
  { name: "JavaScript", icon: "JS", description: "Modern JavaScript, arrays, async, DOM and web APIs" },
  { name: "React", icon: "⚛", description: "Components, props, state, hooks, routing and APIs" },
  { name: "Spring Boot", icon: "SB", description: "REST APIs, dependency injection, JPA and testing" },
  { name: "HTML", icon: "H5", description: "Semantic structure, forms, tables, media and accessibility" }
];

export const categories = ["All", ...new Set(questionData.map(q => q.category))];
