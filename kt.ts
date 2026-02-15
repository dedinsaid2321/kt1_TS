//1 задание
type hobby = "спорт"|"игры"|"музыка"|"танцы";
let myhobby: hobby;
let myhobby2:hobby;
myhobby = "балет"; //специально оставлена, как сказано в задании
myhobby = "танцы";
myhobby2 = "спорт";

console.log("Хобби:", myhobby, myhobby2);

//2 задание
type extra = "химия"|"география"|"русский"|"информатика";
type Facultative = hobby|extra;

let facul: Facultative = "спорт";
let facul1: Facultative = "русский";

console.log(facul, facul1);

//3 задание
type Student = "stud1" | "stud2";
let stud1 = {name:"Макс", age:19, facultative:"информатика"};
let stud2 = {name:"Денис", age:23, facultative:"химия"};

console.log("Студенты:", stud1, stud2);

//4 задание
interface Studentl {
    name:string;
    age:number;
    facultative:Facultative;
}

let studl1 = {name:"Макс", age:19, facultative:"информатика"};
let studl2 = {name:"Денис", age:23, facultative:"химия"};

console.log("Студенты:", studl1, studl2);


//5 задание

type Age = 16|17|18|19;
interface Stud {
    name: string;
    age: Age;
}

let st1:Stud = {name: "Петя", age:18};
// let st2:Stud = {name: "Ромка", age:12}; //выдает ошибкуб, потому что такого нет в Age

console.log("Stud:", st1);

//6 задание
type Group = "A"|"B"|"C"|"D";
interface StudG {
    name: string;
    age: number;
    group: Group;
}

let std1:StudG = {name: "Анатолий", age:18,group:"A" };
// let std2:StudG  = {name: "Ромка", age:20, group:"G"}; //выдает ошибку,потому что такого нет в Group
console.log("Stud:", std1);

//7 задание
class StudentClass{
   name:string;
   age: number;
   facultative: Facultative;
   constructor(studName: string, studAge: number,studFacult:Facultative ) {
	this.name = studName;
	this.age = studAge;
    this.facultative = studFacult;
}
}

let STUD = new StudentClass("Марина", 20, "танцы");
let STUD2 = new StudentClass("Илья", 23, "химия");
console.log(STUD, STUD2);

//8 задание
class StudentClass2{
   name:string;
   age: number;
   facultative: Facultative;
   info():string{
    return `${this.name}, ${this.age}, ${this.facultative}`;
   }
   constructor(studName: string, studAge: number,studFacult:Facultative ) {
	this.name = studName;
	this.age = studAge;
    this.facultative = studFacult;
}
}

let STUDd = new StudentClass2("Антон", 25, "русский");
let STUDd2 = new StudentClass2("Даня", 21, "информатика");
console.log(STUDd.info(), STUDd2.info());

//9 задание
class School {
    students: StudentClass2[] = [];

    addStudent(students:StudentClass2){
        this.students.push(students);
    }
}

const school = new School();
school.addStudent(STUDd);
school.addStudent(STUDd2);
const STUDd3 = new StudentClass2 ("Артём",21,"музыка" );
school.addStudent(STUDd3);
console.log(school.students);

//10 задание
class SchoolList{
    students: StudentClass2[] = [];

    addStudent(students:StudentClass2){
        this.students.push(students);
    }

    listNames(): string[]{
        return this.students.map(student => student.name);
    }
}

const school3 = new SchoolList();
school3.addStudent(STUDd);
school3.addStudent(STUDd2);
school3.addStudent(STUDd3);
console.log(school3.listNames());

//11 задание
class SchoolFacul{
    students: StudentClass2[] = [];

    addStudent(students:StudentClass2){
        this.students.push(students);
    }

    countByFacultative(f: Facultative): number {
        return this.students.filter(student => student.facultative === f).length;
    }
}

const school5 = new SchoolFacul();
school5.addStudent(STUDd);
school5.addStudent(STUDd2);
school5.addStudent(STUDd3);
console.log(school5.countByFacultative("русский"));

//12 задание
class SchoolfindbyNAme{
    students: StudentClass2[] = [];

    addStudent(students:StudentClass2){
        this.students.push(students);
    }

    findByName(name: string): StudentClass | null {
    return this.students.find(s => s.name === name) || null;
    }
}

const school666 = new SchoolfindbyNAme();
school666.addStudent(STUDd);
school666.addStudent(STUDd2);
school666.addStudent(STUDd3);
console.log(school666.findByName("Артём"));

//13 задание
type SchoolEvent = 
|{type: "add"; student: StudentClass2}
|{type: "remove"; name: string}

function handleEvent(school:SchoolfindbyNAme, event:SchoolEvent){
    if (event.type === "add"){
        school.addStudent(event.student);
        console.log(`Студент ${event.student.name} добавлен`)
    }
    else {
        let index = school.students.findIndex(s => s.name === event.name);
        if (index !== -1) {
            let remove = school.students[index]
            school.students.splice(index, 1);
            console.log(`Студент ${remove.name}удален`)
    }
}
}

const school777 = new SchoolfindbyNAme();
school777.addStudent(STUDd);
school777.addStudent(STUDd2);
school777.addStudent(STUDd3);
let NEW = new StudentClass2 ("Никита", 18, "танцы");
handleEvent(school777, {type: "add", student:NEW})
handleEvent(school777, {type: "remove", name:"Артём"})
console.log(school777.students);

//14 задание
class SchoolremovebyNAme{
    students: StudentClass2[] = [];

    addStudent(students:StudentClass2){
        this.students.push(students);
    }

    removeName(name: string): boolean{
    let index = this.students.findIndex(s => s.name === name);
    if (index !== -1) {
        this.students.splice(index, 1);
        return true;
    }
    return false;
}

    }


const school67 = new SchoolremovebyNAme();
school67.addStudent(STUDd);
school67.addStudent(STUDd2);
school67.addStudent(STUDd3);
console.log(school67.removeName("Даня"));

//15 задание
type Lvl = 1|2|3|4;

function Next (level:Lvl): Lvl{
    if (level === 4) return 4;
    return (level + 1) as Lvl;
}

class StudLvl {
    constructor(
        public name: string,
        public age: number,
        public facul: Facultative,
        public level: Lvl
    ) {}
}

let STUDLvl = new StudLvl("Алиса", 20, "танцы", 2);
let STUDLvl2 = new StudLvl("Иван", 24, "игры", 4)
console.log(Next(STUDLvl.level));
console.log(Next(STUDLvl2.level))

