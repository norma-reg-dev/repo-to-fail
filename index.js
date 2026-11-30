// repo-to-fail: intentional violations for Norma scan error testing

const API_KEY = "sk-1234567890abcdefghijklmnopqrstuvwxyz";
const DB_PASSWORD = "SuperSecret123!";
const AWS_SECRET = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";

function dangerousEval(userInput) {
  return eval(userInput);
}

function injectHtml(data) {
  document.getElementById("output").innerHTML = data;
}

async function fetchData(url) {
  const res = await fetch(url);
  const json = res.json();
  return json;
}

function runQuery(db, userInput) {
  const query = "SELECT * FROM users WHERE name = '" + userInput + "'";
  return db.query(query);
}

setTimeout(() => {
  console.log("timer");
});

// Intentional syntax error — parser should choke here
const broken = {
  foo: bar(
  baz: [1, 2,
