**Objective:** Create an exercise that demonstrates the use of the `switch` statement for different levels of access based on a user's role.

## Steps

1. Prompt the user to enter their role and assign the input to a variable named `userRole`.
```javascript
const userRole = prompt('Enter your role:');
```

2. Use a `switch` statement to check the value of `userRole`.
```javascript
switch (userRole.toLowerCase()) {
```

3. Create a `case` for each role with corresponding access levels.

- `'admin'` with access level `'Full access'`
```javascript
  case 'admin':
    console.log('Full access');
    break;
```

- `'manager'` with access level `'Limited access'`
```javascript
  case 'manager':
    console.log('Limited access');
    break;
```

- `'employee'` with access level `'Basic access'`
```javascript
  case 'employee':
    console.log('Basic access');
    break;
```

4. Create a `default` case for unrecognized roles.
```javascript
  default:
    console.log('Role not recognized');
}
```

<details>
<summary>Full Code</summary>

```javascript
const userRole = prompt('Enter your role:');

switch (userRole.toLowerCase()) {
  case 'admin':
    console.log('Full access');
    break;
  case 'manager':
    console.log('Limited access');
    break;
  case 'employee':
    console.log('Basic access');
    break;
  default:
    console.log('Role not recognized');
}
```

</details>
---

When you run the code with different role inputs, you will see the following outputs:

Output 1:
```
Enter your role: > admin
Full access
```

Output 2:
```
Enter your role: > manager
Limited access
```

Output 3:
```
Enter your role: > employee
Basic access
```

Output 4:
```
Enter your role: > unknown_role
Role not recognized
```