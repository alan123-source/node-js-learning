/* Node.js NPM — Full Notes
1️⃣ What is NPM?

NPM stands for:

Node Package Manager

It’s the default package manager for Node.js.

Helps you install, manage, and share JavaScript packages.

Comes automatically when you install Node.js.

2️⃣ Why NPM is Useful

Install third-party libraries (like Express, Axios, Lodash).

Keep track of project dependencies in package.json.

Share your own code as packages.

Run scripts for building, testing, or running your app.

3️⃣ Basic NPM Commands
Command	Purpose
npm init	Initialize a new Node.js project and create package.json
npm init -y	Initialize project with default settings (skip questions)
npm install <package>	Install a package locally (inside your project)
npm install -g <package>	Install a package globally (usable in any project)
npm uninstall <package>	Remove a package
npm update <package>	Update a package
npm list	Show installed packages
npm outdated	Show outdated packages
npm start	Run the start script from package.json
npm run <script>	Run a custom script from package.json
4️⃣ Understanding package.json

package.json keeps track of your project and dependencies.

Example:

{
  "name": "my-node-app",
  "version": "1.0.0",
  "description": "My first Node.js project",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}


name → project name

version → project version

main → entry point file

scripts → commands you can run (npm start, npm run dev)

dependencies → packages needed for the project to run

devDependencies → packages needed only during development (like nodemon)

5️⃣ Installing Packages Locally vs Globally

Local: Only usable in the current project

npm install express


Global: Usable anywhere on your machine
npm install -g <packageName>
npm install -g nodemon


Nodemon is often installed globally so you can run nodemon from any folder.

6️⃣ Saving Dependencies

By default, npm install <package> saves in dependencies.

To explicitly save as dev dependency:

npm install nodemon --save-dev


To remove a package:

npm uninstall express

7️⃣ NPM Scripts

Defined in package.json under "scripts"

Example:

"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}


Run scripts like this:

npm start       # runs node index.js
npm run dev     # runs nodemon index.js

8️⃣ Checking Info About Packages

To get info about a package:

npm info express


Shows:

Version

Dependencies

Author

License

To search for packages:

npm search <package_name>

9️⃣ Other Useful NPM Commands

npm outdated → Shows which packages are outdated

npm update → Updates all outdated packages

npm init -y → Quickly create package.json without prompts

npm list → Lists all installed packages (locally)

10️⃣ Summary

NPM = Node Package Manager, essential for Node.js projects

Helps install, manage, update, and remove packages

package.json is the central file for your project info and dependencies

Scripts let you run commands easily (npm start, npm run dev)

Use local for project-specific packages, global for tools like nodemon*/

const _=require("lodash");
const items=[1,[2,[3,[4]]]]
const newItems=_.flattenDeep(items);
console.log(newItems);

//oru pacakge install chythal ath use chynmenkil nml ayhine require chynm//
//_.flattenDeep(array) flattens a nested array into a single-level array, no matter how deep the nesting is.//

