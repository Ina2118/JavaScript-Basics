function projectsCreation(input){

   let name = input[0];
   let project = Number(input[1]);
   let hour = Number(input[1])*3;
   
   console.log(`The architect ${name} will need ${hour} hours to complete ${project} project/s.`);
}

projectsCreation(["Sanya ","9 "]);