1. 

npm init -y: The -y means "yes to all default values". NPM skips all the questions and immediately creates a package.json file using default settings.

npm init: NPM starts an interactive setup and asks you questions:
package name: (my-app)
version: (1.0.0)
description:
entry point: (index.js)
author:
license: (ISC)


2. 

npm install express mysql2 dotenv cors, can say install (i) , both are same
A. node_modules folder : This folder contains the actual code for all the packages you installed.node_modules = the storage room containing all the libraries your project needs.
B. package-lock.json: This file records the exact versions of every package that was installed.
Why is package-lock.json important?

Suppose you build a project today and install:

express 5.1.0

Next month, Express 5.2.0 is released.

Without package-lock.json, different developers might get different versions, causing the project to behave differently.

With package-lock.json:

✅ Everyone gets the exact same versions.
✅ Your app works consistently on every computer.
✅ Deployments are more reliable.

git rm -r --cached node_modules: used t remove node_modules if we add and commit in the git repo mistakely!


3. 

mkdir client , mkdir server

4. 

git add .

git commit -m "reInitialize project structure"

5. 

git branch -M main

git remote add origin YOUR_REPO_URL

git push -u origin main

6. 

Backend Initialization



