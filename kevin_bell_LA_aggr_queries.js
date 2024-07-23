/* Query 1: Find first name, last name and department name of all the employees who work in research department. */
db.employees.aggregate([{$match: {"department.dept_name":"Research"}}, {$project: {last_name:1, first_name:1, "department.dept_name":1, _id:0}}])

/* Query 2: Find first name, last name and department name of all the employees who work in research department ordered by last name descending. */
db.employees.aggregate([{$match: {"department.dept_name":"Research"}}, {$project: {last_name:1, first_name:1, "department.dept_name":1, _id:0}}, {$sort: {last_name: -1}}])

/* Query 3: select count(*) from department where location = "Ogden" */
db.departments.aggregate([{$match: {location:"Ogden"}}, {$group: {_id: null, Total: {$sum: 1}}})

/* query 4: group documents by location */
db.employees_with_projects.aggregate([{$group: { _id: "$department.location" }}])

/* query 5: find total employees that work in each location */
db.employees_with_projects.aggregate([{$group: { _id: "$department.location", TotalEmployees: {$sum: 1} }}])

/* Query 6: Find out average salary of all the employees by location. */
db.employees_with_projects.aggregate([{$group: { _id: "$department.location", AverageSalary: { $avg: "$salary" } }}])

/* Query 7: Find out average salary (of employees) by location sorted by average salary ascending. */
db.employees_with_projects.aggregate([{$group: { _id: "$department.location", AverageSalary: { $avg: "$salary" } }}, {$sort: { "AverageSalary": 1 }}])

/* Query 8: Find out average salary by location where average salary is less than 65K sorted by average salary ascending. */
db.employees_with_projects.aggregate([{$group: { _id: "$department.location", AverageSalary: { $avg: "$salary" } }}, {$match: {AverageSalary: {$lt: 65000}}}, {$sort: { "AverageSalary": 1 }}])

/* Query 9: Find out average salary by location for all employees whose first name starts with the character 'a' and where average salary is less than 65K sorted by average salary ascending. */
db.employees_with_projects.aggregate([{$match: {first_name: /^a/}}, {$group: { _id: "$department.location", AverageSalary: { $avg: "$salary" } }}, {$match: {AverageSalary: {$lt: 65000}}}, {$sort: { "AverageSalary": 1 }}])
