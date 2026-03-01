  
  //  ceci te permet de te prevenir lorsque tu fait des erreurs de frappes
  export interface FixturesTodoList{
  taskInputValue:string;
  expected:string;
  expectedToutes :string;
  expectedActives:string;
  expectedcompleted :string;
  expectedChampTaskInputFinDetache:string;
  expectedBtnSupprimer:string;
  expectedBtnEffacerLesComplétées:string;
  EspacementtxtTaskInputNotValue:string;
   CountScore:number[];
   
  
 }

 export interface FixturesTodoListCasNonNominal
 {
  taskInputValue: string;
  expected: string;
 
 }
 
 
 class todoList
{
    txtTaskInputValue = '[data-testid="task-input"]';
    btnAdd = '[data-testid="add-button"]';
    txtVerifyTacheTaskList = '[data-testid="task-item"] [data-testid="task-label"]';
    btnToutes = '[data-testid="filter-all"]';
    btnActive =  '[data-testid="filter-active"]';
    btnCompletes = '[data-testid="filter-completed"]';
    ChampTaskInputFinDetache='[data-testid="task-input"]';
    btnSupprimer= '[data-testid="delete-button"]';
    btnEffacerLesCompletees='[data-testid="clear-completed-button"]';
    TastCheckboxNotBeChecked ='[data-testid="task-checkbox"]';
    

   
  

   setTaskInput (taskInputValue:string)
   {
        cy.get(this.txtTaskInputValue).type(taskInputValue);
   }

   clickAddButton()
   {
     cy.get(this.btnAdd).click();
   }

    verifyTacheTaskList(index: number,expected:string)
    {
      
       
        cy.get(this.txtVerifyTacheTaskList).eq(index).should("have.text", expected);

      
        
    //  cy.get(this.txtVerifyTacheTaskList).eq(index).should("have.text", expected);
    }

    verifyPresencefilterAll(expectedToutes :string)
    {
        cy.get(this.btnToutes)
      .should("be.visible")
      .invoke('text')
      .then((text)=>{
       expect (text.trim()).to.eq(expectedToutes.trim())
      })
      // .and("have.text", expectedToutes);
    }

    verifyPresenceFilterActive (expectedActives :string)
    {
        cy.get(this.btnActive)
      .should("be.visible")
      .invoke('text')
      .then((text)=>{expect(text.trim()).to.eq(expectedActives.trim())})
      
    
    }

    verifyPresenceFiltercompleted (expectedcompleted :string)
    {
        cy.get(this.btnCompletes)
      .should("be.visible")
      .invoke("text")
      .then((text) =>{ expect (text.trim()).to.eq(expectedcompleted.trim())})
      // .and("have.text", expectedcompleted );
    
    }

    verifyChampTaskInputFinDetache (expectedChampTaskInputFinDetache:string)
    {
      
         
          // cy.get(this.ChampTaskInputFinDetache).as('ChampTaskInputFinDetache');
          // cy.wait('@ChampTaskInputFinDetache')
          cy.get(this.ChampTaskInputFinDetache).should("have.value", expectedChampTaskInputFinDetache);

        // cy.get(this.ChampTaskInputFinDetache).should("have.value", expectedChampTaskInputFinDetache);
    }

    verifybtnSupprimer (expectedBtnSupprimer:string)
    {
        cy.get(this.btnSupprimer)
      .should("be.visible")
      .and("contains.text", expectedBtnSupprimer);
    }

    verifyBtnEffacerLesComplétées (expectedBtnEffacerLesComplétées:string)
    {
        cy.get(this.btnEffacerLesCompletees)
      .should("be.visible")
    
       .invoke('text')
      .invoke('trim')
  .then((text) => {
   
    expect(text).to.include(expectedBtnEffacerLesComplétées.trim());
    
    
    
  });
      
    
    }

    verifyTastCheckboxNotBeChecked()
    {
      cy.get(this.TastCheckboxNotBeChecked)
      .should("exist")
      .and("not.be.checked");
    }


    verifyEspacementtxtTaskInputNotValue(EspacementtxtTaskInputNotValue:string)
    {
      const stub = cy.stub(); // espion pour intercepter l'alerte
           cy.on("window:alert", stub);

      cy.get(this.txtTaskInputValue).type(EspacementtxtTaskInputNotValue);
      
       cy.get(this.btnAdd).click()
       cy.then(()=>{
              expect(stub.getCall(0)).to.be.calledWith('⚠️ Veuillez entrer une tâche !')
          })
    }

    verifyEspacementtxtTaskInputValueCorriger(expectEspacementtxtTaskInputValue : string){
       
    }
    

    verifyCounterVisibleEtContientleScore(CountScore:number){
      cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain",CountScore);
    }


    verifyRepetitionsuccessivesCheckboxCocheerEtNonCochees(){

      cy.get('[data-testid="filter-all"]').click(); // ✅ s'assurer que toutes les tâches sont visible

       cy.get('[data-testid="task-checkbox"]').check();
      cy.get('[data-testid="task-checkbox"]:checked').should("be.checked");
    
      cy.get('[data-testid="task-label"]')
        .should("contain", "acheter des pommes")
        .and("have.css", "text-decoration-line", "line-through");

      cy.get('[data-testid="task-label"]')
        .eq(0)
        .should("have.css", "color", "rgb(153, 153, 153)");


      cy.get('[data-testid="filter-all"]').click();
      cy.get('[data-testid="task-label"]')
        .should("contain", "acheter des pommes");
        cy.get('[data-testid="filter-active"]').click();
        cy.get('[data-testid="task-label"]').eq(0).should("not.be.visible");
        
      cy.get('[data-testid="filter-completed"]').click();
      cy.get('[data-testid="task-label"]')

        .should("contain", "acheter des pommes");

        cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain",0);


        cy.get('[data-testid="task-checkbox"]').uncheck() ;
        cy.contains('[data-testid="task-label"]', "acheter des pommes")
        .closest('[data-testid="task-item"]')
        .find('[data-testid="task-checkbox"]')
        .should("not.be.checked")
        .and("exist");

      

        cy.get('[data-testid="filter-all"]').click();
      cy.get('[data-testid="task-label"]')
        .should("contain", "acheter des pommes");
        cy.get('[data-testid="filter-active"]').click();
       
        cy.get('[data-testid="task-label"]')

        .should("contain", "acheter des pommes");
      cy.get('[data-testid="filter-completed"]').click();
       cy.get('[data-testid="task-label"]').eq(0).should("not.be.visible");
       cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain",1);

      
    }

    boucleVerifyRepetitionsuccessivesCheckboxCocheerEtNonCochees(){

      for (let i = 0; i < 2; i++) {
    this.verifyRepetitionsuccessivesCheckboxCocheerEtNonCochees();
  }
}


}

export default todoList