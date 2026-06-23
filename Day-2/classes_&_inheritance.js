// ===== Task 1 – Create class Vehicle =====
class Vehicle {
}


// ===== Task 2 – Add constructor =====
class Vehicle {
  constructor(brand, owner) {
    this.brand = brand;
    this.owner = owner;
  }
}


// ===== Task 3 – Add method drive() =====
class Vehicle {
  constructor(brand, owner) {
    this.brand = brand;
    this.owner = owner;
  }
  drive() {
    return `${this.owner} is driving a ${this.brand} vehicle.`;
  }
}

const vehicle1 = new Vehicle("Toyota", "Abijal Subedi");
console.log(vehicle1.drive());



// ===== Task 4 – Extend class Bike =====
class Bike extends Vehicle {
}

const bike1 = new Bike("Yamaha", "Abijal Subedi");
console.log(bike1.drive()); // inherited method



// ===== Task 5 – Override drive() =====
class Bike extends Vehicle {
  drive() {
    return `${this.owner} is riding a ${this.brand} bike.`;
  }
}

const bike2 = new Bike("Yamaha", "Abijal Subedi");
console.log(bike2.drive());



// ===== Task 6 – Create class Student =====
class Student {
  constructor(name) {
    this.name = name;
  }
}


// ===== Task 7 – Add marks property =====
class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }
  showMarks() {
    return `${this.name} scored ${this.marks} marks.`;
  }
}

const student1 = new Student("Abijal Subedi", 85);
console.log(student1.showMarks());



// ===== Task 8 – Inherit class Programmer =====
class Programmer extends Student {
  constructor(name, marks, language) {
    super(name, marks); // ===== Task 9 – Call parent method using super() =====
    this.language = language;
  }
  showSkills() {
    return `${this.name} codes in ${this.language}.`;
  }
}

const programmer1 = new Programmer("Abijal Subedi", 90, "JavaScript");
console.log(programmer1.showMarks());  // inherited from Student
console.log(programmer1.showSkills()); // own method


// ===== Task 10 – Create multiple child classes =====
class WebDeveloper extends Student {
  constructor(name, marks, framework) {
    super(name, marks);
    this.framework = framework;
  }
  showFramework() {
    return `${this.name} works with ${this.framework}.`;
  }
}

class DataAnalyst extends Student {
  constructor(name, marks, tool) {
    super(name, marks);
    this.tool = tool;
  }
  showTool() {
    return `${this.name} analyzes data using ${this.tool}.`;
  }
}

const webDev1 = new WebDeveloper("Abijal Subedi", 88, "React");
const analyst1 = new DataAnalyst("Abijal Subedi", 92, "Excel");

console.log(webDev1.showMarks());     // inherited
console.log(webDev1.showFramework()); // own
console.log(analyst1.showMarks());    // inherited
console.log(analyst1.showTool());     // own
