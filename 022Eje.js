// Ejercicio 22: Métodos de Array Avanzados

// Dataset de Ejemplo

let empleados = [
  { nombre: "Ana", edad: 28, salario: 50000, departamento: "IT" },
  { nombre: "Carlos", edad: 35, salario: 60000, departamento: "Ventas" },
  { nombre: "María", edad: 42, salario: 75000, departamento: "IT" },
  { nombre: "Juan", edad: 29, salario: 45000, departamento: "Marketing" },
  { nombre: "Laura", edad: 38, salario: 65000, departamento: "Ventas" },
];


// filter() - Filtrar

// Empleados del departamento IT
let empleadosIT = empleados.filter(emp =>
 emp.departamento === "IT"
);
console.log(empleadosIT); // Ana y María
// Empleados con salario > 55000
let salarioAlto = empleados.filter(emp =>
 emp.salario > 55000
);
console.log(salarioAlto.length); // 3 empleados

//map() - Transformar

// Solo los nombres
let nombres = empleados.map(emp => emp.nombre);
console.log(nombres);
// ["Ana", "Carlos", "María", "Juan", "Laura"]
// Salarios con aumento del 10%
let nuevosSalarios = empleados.map(emp => ({
 ...emp,
 salario: emp.salario * 1.1
}));

//reduce() - Resumir

// Suma total de salarios
let totalSalarios = empleados.reduce((total, emp) =>
 total + emp.salario, 0
);
console.log(totalSalarios); // 295000
// Agrupar por departamento
let porDepartamento = empleados.reduce((grupos,
emp) => {
 grupos[emp.departamento] =
grupos[emp.departamento] || [];
 grupos[emp.departamento].push(emp);
 return grupos;
}, {});