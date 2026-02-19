  class todoList
{
    txtTaskInputValue = '[data-testid="task-input"]';
    btnAdd = '[data-testid="add-button"]';
    txtVerifyTacheTaskList = '[data-testid="task-label"]';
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

    verifyTacheTaskList(expected:string)
    {
     cy.get(this.txtVerifyTacheTaskList).should("have.text", expected);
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
      
        cy.get(this.ChampTaskInputFinDetache)
        .clear();
        cy.get(this.ChampTaskInputFinDetache).should("have.value", expectedChampTaskInputFinDetache);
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


    

// {
//   cy.wrap(['acheter des pommes', 'acheter du lait']).its(1).should('eq', 'acheter du lait') // true
// }





}

export default todoList