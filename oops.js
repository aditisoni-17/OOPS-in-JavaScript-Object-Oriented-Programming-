class Employee {
  constructor(name, age, department) {
    this.name = name;
    this.age = age;
    this.department = department;
  }
  introduce() {
    console.log(`Hi,I'm ${this.name} from the ${this.department} department.`);
  }
}
class RegularEmployee extends Employee {
  #salary;
  #performanceScore;
  static count = 0;
  static comparePerformance(a, b) {
    if (a.#performanceScore > b.#performanceScore) {
      return `${a.name}`;
    } else if (a.#performanceScore < b.#performanceScore) {
      return `${b.name}`;
    } else {
      return "equal";
    }
  }

  constructor(name, age, department, salary, performanceScore) {
    super(name, age, department);
    this.#salary = salary;
    this.#performanceScore = performanceScore;
  }
  getSalary() {
    return this.#salary;
  }
  getPerformance() {
    return this.#performanceScore;
  }
  giveRaise(percentOrAmount) {
    if (percentOrAmount <= 0) {
      console.log("Invalid raise amount");
      return;
    }
    this.#salary += percentOrAmount;
    console.log("salary updated");
    return;
  }
  get details() {
    return `name: ${this.name}, age: ${this.age}, department: ${
      this.department
    } , salary: ${this.#salary} , performance: ${this.#performanceScore};`;
  }
}
class Manager extends Employee {
  constructor(name, age, department, teamSize) {
    super(name, age, department);
    this.teamSize = teamSize;
  }
  introduce() {
    console.log(
      `Manager ${this.name} oversees a team of ${this.teamSize} people in ${this.department}.`
    );
  }

  get details() {
    return `name: ${this.name}, age: ${this.age}, department: ${this.department} , team size: ${this.teamSize};`;
  }
}
class CompanySystem {
  constructor() {
    this.employees = [];
  }
  addEmployee(employee) {
    this.employees.push(employee);
  }
  listEmployees() {
    this.employees.forEach((emp) => {
      console.log(emp.details);
    });
  }
  getHighestSalaryEmployee() {
    const reg_emp = this.employees.filter(
      (emp) => emp instanceof RegularEmployee
    );
    if (reg_emp.length === 0) {
      return null;
    }
    // max salary
    let maxEmpSalary = reg_emp[0];
    for (let i = 1; i < reg_emp.length; i++) {
      if (reg_emp[i].getSalary() > maxEmpSalary.getSalary()) {
        maxEmpSalary = reg_emp[i];
      }
    }
    return maxEmpSalary;
  }
  getTopPerformers(threshold) {
    const topPerformers = this.employees.filter(
      (emp) =>
        emp instanceof RegularEmployee && emp.getPerformance() >= threshold
    );
    return topPerformers;
  }
}

// ======== TESTING ========

// Step 1: Create RegularEmployee
// name, age, department, salary, performanceScore
const e1 = new RegularEmployee("Alice", 28, "IT", 60000, 85);
const e2 = new RegularEmployee("Bob", 32, "Finance", 55000, 78);
const e3 = new RegularEmployee("Charlie", 25, "HR", 48000, 92);
const e4 = new RegularEmployee("Daisy", 30, "Marketing", 52000, 65);

// Step 2: Create Manager
// name, age, department, teamSize
const m1 = new Manager("Edward", 45, "IT", 12);

// Step 3: Extract common properties in Employee Class

// Step 3: Create company system
const company = new CompanySystem();

// Step 4: Should have `employees` array property to manage employees

// Step 5: `addEmployee` function to add employees
company.addEmployee(e1);
company.addEmployee(e2);
company.addEmployee(e3);
company.addEmployee(e4);
company.addEmployee(m1);

console.log("\n--- Introductions ---");
// Step 6: Employee Introduction - `Hi, I'm ${this.name} from the ${this.department} department.`;
e1.introduce();

// Step 7: Override manager introduction
// `Manager ${this.name} oversees a team of ${this.teamSize} people in ${this.department}.`
m1.introduce();

// Step 8: Private salary
// console.log("\n--- Encapsulation Test (should fail) ---");
// e1.salary = 999999;
// console.log("Attempted external change:", e1.salary);
console.log("Actual salary:", e1.getSalary());

// Step 9: `Employee ${this.name}, Dept: ${this.department}, Salary: ${this.#salary}, Performance: ${this.#performanceScore}`
console.log("\n--- Employee Details ---");
console.log(e3.details);

// Step 10: Count of regular employees (hint: use static)
console.log("\nTotal Regular Employees:", RegularEmployee.count);

// Step 11: Compare performance (hint: use static)
console.log("\n--- Compare Performance ---");
console.log(RegularEmployee.comparePerformance(e1, e3));

// Step 12: Company - List of employees
console.log("\n--- Company List ---");
company.listEmployees();

// Step 13: Company - Highest salary employee
console.log("\n--- Highest Salary Employee ---");
const highestSalary = company.getHighestSalaryEmployee();
console.log(highestSalary.details);

// Step 14: Company - Top Performer
console.log("\n--- Top Performers (score ≥ 80) ---");
console.log(company.getTopPerformers(80));
