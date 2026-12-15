const mongoose = require("mongoose");

if (process.argv.length < 3) {
  console.log("Missing password");
  process.exit(1);
}

const password = process.argv[2];

const url = `mongodb+srv://waynela162002_db_user:${password}@cluster0.szeplmj.mongodb.net/phonebookApp`;

mongoose.set("strictQuery", false);

mongoose.connect(url, { family: 4 });

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
});

const Person = mongoose.model("Person", personSchema);

if (process.argv.length === 3) {
  Person.find({}).then((result) => {
    console.log("phonebook:");
    result.forEach((person) => {
      console.log(`${person.name} ${person.number}`);
    });
    mongoose.connection.close();
    process.exit(0);
  });
} else if (process.argv.length < 5) {
  console.log("Missing phone number");
  mongoose.connection.close();
  process.exit(1);
} else {
  const name = process.argv[3];
  const number = process.argv[4];

  const person = new Person({
    name: name,
    number: number,
  });

  person.save().then((result) => {
    console.log(`added ${name} number ${number} to phonebook`);
    mongoose.connection.close();
  });
}
