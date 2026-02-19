import todoList from "../pageObject/todoList";

describe("template spec", () => {
  beforeEach(() => {
    cy.visit("/todo-list-cypress.html");
  });
  it("successfully loads", () => {
    cy.visit("/todo-list-cypress.html");
  });

  it("todoList balises exist", () => {
    cy.get('[data-testid="container"]').should("exist");
  });

  it("ta balise container exists", () => {
    cy.get('[data-testid="container"]').should("be.visible");
  });

  it("ta classe header existe", () => {
    cy.get('[data-testid="header"]').should("exist");
  });

  it("Ton titre : Ma Todo List existe", () => {
    cy.get('[data-testid="page-title"]').should("contain", "Ma Todo List");
  });

  it("Verifie que la balise h1 n'apparaisse qu une fois", () => {
    cy.get('[data-testid="page-title"]').should("have.length", 1);
  });

  it("verifie que le champ de saisie est vide", () => {
    cy.get('[data-testid="task-input"]').should("have.value", "");
  });

  // scenario 1:
  it("verifie que le champ de saisie est vide et que lorsque je clique sur le bouton ajouter, je vois l'alerte ", () => {
    const stub = cy.stub(); // espion pour intercepter l'alerte
    cy.on("window:alert", stub);

    // cy.get('[data-testid="add-button"]')
    //   .click()
    //   .then(() => {
    //     expect(stub.getCall(0)).to.be.calledWith(
    //       "⚠️ Veuillez entrer une tâche !",
    //     );
    //   });

    cy.get('[data-testid="add-button"]').as("btnajouter");
    cy.get("@btnajouter").first().click();
    cy.get("@btnajouter").then(() => {
      expect(stub.getCall(0)).to.be.calledWith(
        "⚠️ Veuillez entrer une tâche !",
      );
    });
  });

  it("une fois que j'ai vu l'alerte  je verifie que le block contient le message \"Aucune tâche pour le moment\" ", () => {
    cy.get('[data-testid ="empty-state"]').should(
      "contain",
      "Aucune tâche pour le moment",
    );
    cy.get('[data-testid ="empty-state"]').should(
      "contain",
      "Ajoutez-en une pour commencer !",
    );
    cy.get('[data-testid ="empty-state"]').should("be.visible");
  });

  it("verifie  que le block de la liste de taches est vide et qu'il n'est pas visible", () => {
    cy.get('[data-testid ="task-list"]').should("be.empty");
    cy.get('[data-testid ="task-list-container"]').should("not.be.visible");
  });

  it('verifie que le block contient le message "Aucune tâche pour le moment"', () => {
    cy.get('[data-testid ="empty-state"]')
      .should("contain", "Aucune tâche pour le moment")
      .and("contain", "Ajoutez-en une pour commencer !");
    cy.get('[data-testid ="empty-state"]').should("be.visible");
  });

  it("je verifie la presence du boutton ajouter", () => {
    cy.get('[data-testid="add-button"]')
      .should("be.visible")
      .and("contain", "Ajouter");
  });

  it('je verifie que mon formulaire contient "Ajouter"', () => {
    cy.get('[data-testid="task-form"]') // yields <form>...</form>
      .contains('[data-testid="task-form"]', "Ajouter") // yields <form>...</form>
      .submit(); // yields <form>...</form>
  });

  // scenario 2:

  it("exemple avec cypress-real-events : je peux ajouter une tache", () => {
    cy.get('[data-testid="task-input"]')
      .realClick()
      .realType("acheter des bananes");
    cy.get('[data-testid="add-button"]').realClick();
    cy.get('[data-testid="task-list"]').should(
      "contain",
      "acheter des bananes",
    );
  });

  it("todoListTest: verifie que je peux ajouter une tache", () => {
    cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();

      ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
    });
  });

  // scenario 2.a bis:
  
    it("je verifie que tous les éléments sont presents lors de l' ajout de la tache", () => {
    
      cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();

      ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
      ln.verifyPresencefilterAll(data.expectedToutes);
      ln.verifyPresenceFilterActive(data.expectedActives);
      ln.verifyPresenceFiltercompleted(data.expectedcompleted);
      cy.get('[data-testid="footer"]').should("be.visible");
      ln.verifyBtnEffacerLesComplétées(data.expectedBtnEffacerLesComplétées);
      cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "1");
    cy.get('[data-testid="task-item"]').should("have.length", 1);
    ln.verifyTastCheckboxNotBeChecked();
    ln.verifyTacheTaskList(data.expected);
    ln.verifybtnSupprimer(data.expectedBtnSupprimer);
    cy.get('[data-testid="task-counter-text"]')
      .first()
      .should("contain", "tâche(s) restante(s)");
      ln.verifyChampTaskInputFinDetache(data.expectedChampTaskInputFinDetache);


    });
    
  
  });

  

  // scenario 3 factoriser : 
  it("je verifie que je peux ajouter plusieurs taches", () => {
    cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();
        ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
      cy.get('[data-testid="task-input"]').type("acheter du lait");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-list"]').should("contain", "acheter du lait");
    cy.get('[data-testid="task-item"]').should("have.length", 2);
    cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "2");
       ln.verifyChampTaskInputFinDetache(data.expectedChampTaskInputFinDetache);

    })

  });



  // scenario 4 factoriser : 
it("verifie que je peux supprimer une tache quand mon compteur est à 1", () => {

     cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();
        ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
     cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "1");
      ln.verifybtnSupprimer(data.expectedBtnSupprimer);
    
       ln.verifyChampTaskInputFinDetache(data.expectedChampTaskInputFinDetache);
    
    cy.get('[data-testid="delete-button"]').click();
    cy.get('[data-testid="task-counter"]').should("not.be.visible");

    cy.get('[data-testid ="task-list"]').should("be.empty");
    cy.get('[data-testid ="empty-state"]')
      .should("contain", "Aucune tâche pour le moment")
      .and("contain", "Ajoutez-en une pour commencer !");
    cy.get('[data-testid ="empty-state"]').should("be.visible");
     });

    
  });


  // scenario 5 factoriser : 

  it("verifie que je ne peux pas supprimer  la tache quand la checkbox n'est pas cochée, lorsque j'appuie sur le boutton effacer les completées, l'alerte apparait bien avec \"ℹ️ Aucune tâche complétée à effacer !\"", () => {
    cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();
        ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
    cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "1");
    
    ln.verifybtnSupprimer(data.expectedBtnSupprimer);
    ln.verifyChampTaskInputFinDetache(data.expectedChampTaskInputFinDetache);
    ln.verifyBtnEffacerLesComplétées(data.expectedBtnEffacerLesComplétées);
     const stub = cy.stub(); // espion pour intercepter l'alerte

    cy.on("window:alert", stub);
    cy.get('[data-testid="clear-completed-button"]').as("btnClearCompleted");
    cy.get("@btnClearCompleted").first().click();
    cy.get("@btnClearCompleted").then(() => {
      expect(stub.getCall(0)).to.be.calledWith(
        "ℹ️ Aucune tâche complétée à effacer !",
      );
    });
  });

  });

  

  // scenario 6 factoriser : 

it(" je verifie lorsque la tache est présente, que je peux cocher la cache checkbox, comportement attendu texte doit etre barre et grisé, doit etre visible dans le bouton complete et  le bouton toutes et non visible dans active, doit decrementer  le compteur ", () => {
    cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();
        ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
      ln.verifyPresencefilterAll(data.expectedToutes);
      ln.verifyPresenceFilterActive(data.expectedActives);
      ln.verifyPresenceFiltercompleted(data.expectedcompleted);
  
  
    cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "1");
    cy.get('[data-testid="task-item"]').should("have.length", 1);
    ln.verifyTastCheckboxNotBeChecked()
   
    cy.get('[data-testid="task-label"]')
      .should("be.visible")
      .and("contain", "acheter des pommes");
    cy.get('[data-testid="task-checkbox"]').check();
    cy.get('[data-testid="task-checkbox"]:checked').should("be.checked");
    cy.get('[data-testid="task-label"]')
      .should("contain", "acheter des pommes")
      .and("have.css", "text-decoration-line", "line-through");

    cy.get('[data-testid="task-label"]').should(
      "have.css",
      "color",
      "rgb(153, 153, 153)",
    );

    cy.get('[data-testid="filter-completed"]').click();
    cy.get('[data-testid="task-label"]')
      .should("contain", "acheter des pommes")
      .and("have.css", "text-decoration-line", "line-through")

      .and("be.visible");
    cy.get('[data-testid="task-label"]').should(
      "have.css",
      "color",
      "rgb(153, 153, 153)",
    );
    cy.get('[data-testid="filter-all"]').click();
    cy.get('[data-testid="task-label"]')
      .should("contain", "acheter des pommes")
      .and("have.css", "text-decoration-line", "line-through")

      .and("be.visible");
    cy.get('[data-testid="task-label"]').should(
      "have.css",
      "color",
      "rgb(153, 153, 153)",
    );
    cy.get('[data-testid="filter-active"]').click();
    cy.get('[data-testid="task-label"]').should("not.be.visible");
    cy.get('[data-testid="task-counter"]').should("contain", "0");

    
  });
  });


  // scenario 7 factoriser : 

   it("verifie que la tache est affecter au bon filtre si la checkbox n'est pas cochée", () => {
    cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();
        ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
      ln. verifyTastCheckboxNotBeChecked();
    

    cy.get('[data-testid="filter-active"]').click();
    cy.get('[data-testid="task-list"]').should("contain", "acheter des pommes");
    cy.get('[data-testid="filter-completed"]').click();
    cy.get('[data-testid="task-label"]').should("not.be.visible");

    cy.get('[data-testid="filter-all"]').click();
    cy.get('[data-testid="task-list"]').should("contain", "acheter des pommes");
    });
  });


  // scenario 8 :
  it("verifie que lorsque j'ai plusieurs taches, certaines cochées et d'autre non, comportement attendu filtres pour les cochees au bon endroit, filtres pour  les non cochees au bon endroits,  bonne decrementaion du compteur correspondant au tache cochee et,  bonne incrementation du compteur correspondant aux cases non cochée", () => {
    cy.get('[data-testid="task-input"]').type("acheter des pommes");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should(
      "contain",
      "acheter des pommes",
    );
    cy.get('[data-testid="task-checkbox"]').check();
    cy.get('[data-testid="task-checkbox"]:checked').should("be.checked");
    cy.get('[data-testid="task-label"]')
      .should("contain", "acheter des pommes")
      .and("have.css", "text-decoration-line", "line-through");

    cy.get('[data-testid="task-label"]')
      .eq(0)
      .should("have.css", "color", "rgb(153, 153, 153)");
    cy.get('[data-testid="task-input"]').type("acheter du lait");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should("contain", "acheter du lait");
    cy.contains('[data-testid="task-label"]', "acheter du lait")
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
      .should("not.be.checked")
      .and("exist");

    cy.get('[data-testid="task-label"]')
      .should("be.visible")
      .and("contain", "acheter du lait");

    cy.get('[data-testid="task-input"]').type("acheter du pain");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should("contain", "acheter du pain");
    // cy.contains('[data-testid="task-label"]', "acheter du pain").closest('[data-testid="task-item"]').find('[data-testid="task-checkbox"]').check().should("be.checked");

    cy.contains('[data-testid="task-label"]', "acheter du pain").as(
      "taskLabel",
    );

     cy.get("@taskLabel")
       .closest('[data-testid="task-item"]')
       .find('[data-testid="task-checkbox"]')
       .check()

       cy.get("@taskLabel")
       .closest('[data-testid="task-item"]')
       .find('[data-testid="task-checkbox"]')
       .should("be.checked");



    cy.get('[data-testid="task-label"]')
      .should("contain", "acheter du pain")
      .and("have.css", "text-decoration-line", "line-through");

    cy.get('[data-testid="task-label"]').should(
      "have.css",
      "color",
      "rgb(153, 153, 153)",
    );
    cy.get('[data-testid="task-input"]').type("acheter des fraises");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should(
      "contain",
      "acheter des fraises",
    );
    cy.contains('[data-testid="task-label"]', "acheter des fraises")
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
      .should("not.be.checked")
      .and("exist");

    cy.get('[data-testid="task-label"]')
      .should("be.visible")
      .and("contain", "acheter des fraises");

    cy.get('[data-testid="filter-all"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du lait");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du pain");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des fraises");

    cy.get('[data-testid="filter-active"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du lait");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des fraises");
    cy.get('[data-testid="task-label"]').eq(0).should("not.be.visible");
    cy.get('[data-testid="task-label"]').eq(2).should("not.be.visible");

    cy.get('[data-testid="filter-completed"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du pain");
    cy.get('[data-testid="task-label"]').eq(1).should("not.be.visible");
    cy.get('[data-testid="task-label"]').eq(3).should("not.be.visible");

    cy.get('[data-testid="task-item"]').should("have.length", 4);
    cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "2");
    cy.get('[data-testid="task-input"]').should("have.value", "");
  });

  // scenario 9 :
  it("verifie que je peux supprimer les cases cochees en appuyant sur le bouton effacer les completees, lorsque j'ai plusieurs cases dont certaines sont cochees, comportement aussi attendu que cela supprime la ou les taches des filtres ou elles étaient", () => {
    cy.get('[data-testid="task-input"]').type("acheter des pommes");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should(
      "contain",
      "acheter des pommes",
    );
    cy.get('[data-testid="task-checkbox"]').check();
    cy.get('[data-testid="task-checkbox"]:checked').should("be.checked");

    cy.get('[data-testid="task-input"]').type("acheter du lait");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should("contain", "acheter du lait");
    cy.contains('[data-testid="task-label"]', "acheter du lait")
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
      .should("not.be.checked")
      .and("exist");

    cy.get('[data-testid="task-label"]')
      .should("be.visible")
      .and("contain", "acheter du lait");

    cy.get('[data-testid="task-input"]').type("acheter du pain");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should("contain", "acheter du pain");
    

    cy.contains('[data-testid="task-label"]', "acheter du pain").as('taskLabel')
    cy.get('@taskLabel')
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
       .check()

       cy.get('@taskLabel')
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
      .should("be.checked");

    cy.get('[data-testid="task-label"]').should("contain", "acheter du pain");
    cy.get('[data-testid="task-input"]').type("acheter des fraises");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-label"]').should(
      "contain",
      "acheter des fraises",
    );
    cy.contains('[data-testid="task-label"]', "acheter des fraises")
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
      .should("not.be.checked")
      .and("exist");

    cy.get('[data-testid="task-label"]')
      .should("be.visible")
      .and("contain", "acheter des fraises");

    cy.get('[data-testid="filter-all"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du lait");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du pain");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des fraises");

    cy.get('[data-testid="filter-active"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du lait");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des fraises");
    cy.get('[data-testid="task-label"]').eq(0).should("not.be.visible");
    cy.get('[data-testid="task-label"]').eq(2).should("not.be.visible");

    cy.get('[data-testid="filter-completed"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du pain");
    cy.get('[data-testid="task-label"]').eq(1).should("not.be.visible");
    cy.get('[data-testid="task-label"]').eq(3).should("not.be.visible");

    cy.get('[data-testid="task-item"]').should("have.length", 4);
    cy.get('[data-testid="clear-completed-button"]').click();

    cy.get('[data-testid="task-item"]').should(
      "not.contain",
      "acheter des pommes",
    );
    cy.get('[data-testid="task-item"]').should(
      "not.contain",
      "acheter du pain",
    );
    cy.get('[data-testid="filter-all"]').click();

    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du lait");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des fraises");
    cy.get('[data-testid="task-item"]').should(
      "not.contain",
      "acheter des pommes",
    );
    cy.get('[data-testid="task-item"]').should(
      "not.contain",
      "acheter du pain",
    );
    cy.get('[data-testid="filter-active"]').click();

    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter du lait");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des fraises");
    cy.get('[data-testid="filter-completed"]').click();
    cy.get('[data-testid="task-item"]')

      .should("not.contain", "acheter du pain");
    cy.get('[data-testid="task-item"]').should(
      "not.contain",
      "acheter des pommes",
    );
  });

  // scenario 10 :
  //  it('verifie que je peux basculer dans le bon comportement adequat lorsque je coche ou ne coche pas  la checkbox plusieurs fois avec les bonnes actions', () => {


  //  });

  // scenario 11 :
   it(' verifie que je peux avoir pour deux item le meme texte, comportement adequat si l\'un est coché et l\'autre non', () => {
      cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();
        ln.setTaskInput(data.taskInputValue);
      ln.clickAddButton();
      ln.verifyTacheTaskList(data.expected);
      ln.verifyTastCheckboxNotBeChecked()
    
      cy.get('[data-testid="task-input"]').type("acheter des pommes");
    cy.get('[data-testid="add-button"]').click();
    cy.get('[data-testid="task-list"]').should("contain", "acheter des pommes");
     cy.contains('[data-testid="task-label"]', "acheter des pommes").as('taskLabel')
    cy.get('@taskLabel')
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
       .check()

       cy.get('@taskLabel')
      .closest('[data-testid="task-item"]')
      .find('[data-testid="task-checkbox"]')
      .should("be.checked");

    cy.get('[data-testid="task-label"]').should("contain", "acheter des pommes");
    cy.get('[data-testid="task-item"]').should("have.length", 2);
    cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "1");
       ln.verifyChampTaskInputFinDetache(data.expectedChampTaskInputFinDetache);



cy.get('[data-testid="filter-all"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    

    cy.get('[data-testid="filter-active"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    
    cy.get('[data-testid="task-label"]').eq(0).should("not.be.visible");
    

    cy.get('[data-testid="filter-completed"]').click();
    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
   
    cy.get('[data-testid="task-label"]').eq(1).should("not.be.visible");
    

    cy.get('[data-testid="task-item"]').should("have.length", 2);
    cy.get('[data-testid="clear-completed-button"]').click();

    cy.get('[data-testid="task-item"]').should("have.length", 1);
    cy.get('[data-testid="task-counter"]')
      .should("be.visible")
      .and("contain", "1");
    
    cy.get('[data-testid="filter-all"]').click();

    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
    
    
    
    cy.get('[data-testid="filter-active"]').click();

    cy.get('[data-testid="task-label"]')

      .should("contain", "acheter des pommes");
   
    cy.get('[data-testid="filter-completed"]').click();
    
     cy.get('[data-testid="task-label"]').eq(0).should("not.be.visible");


      });
   });

  // ? a faire tester les cas limites : 

  //  scenario 12 : 
   it('verifie le nombre de caracteres lors de l\'ajout de la tache, actuellement cela est limte par la hauteur de la page', () => {
    cy.fixture("fixturesTodoList").then((data) => {
      const ln = new todoList();
        
        const stub = cy.stub(); // espion pour intercepter l'alerte
           cy.on("window:alert", stub);

        data.taskInputValueLength = data.taskInputValue.length 

       if ( data.taskInputValueLength === data.taskInputValue.length  ) {
        
 if (data.taskInputValueLength >= 1 &&  data.taskInputValueLength <=25) {
          ln.setTaskInput(data.taskInputValue);
          console.log(data.taskInputValueLength);
          
        }else {
          console.log("erreur",data.taskInputValueLength );
          ln.setTaskInput(data.taskInputValue);// devrait declencher l'alerte
          cy.get('[data-testid="task-input"]').then(()=>{
              expect(stub.getCall(0)).to.be.calledWith('veuillez entrer une valeur comprise entre 1 et 25 caracteres')
          })
           
          
        }
        

       } 

       ln.verifyChampTaskInputFinDetache(data.expectedChampTaskInputFinDetache);
       // ✅ Réinitialise l'historique du stub pour le 2ème test
        stub.resetHistory();

        data.taskInputValueLength = data.taskInputValueAlerteTropDecaractere.length;
       
        if ( data.taskInputValueLength === data.taskInputValueAlerteTropDecaractere.length  ) {
        
 if (data.taskInputValueLength >= 1 &&  data.taskInputValueLength <=25) {
          
          ln.setTaskInput(data.taskInputValueAlerteTropDecaractere);
          console.log(data.taskInputValueLength);
          
        }else {
          console.log("erreur",data.taskInputValueLength );
          ln.setTaskInput(data.taskInputValueAlerteTropDecaractere);// devrait declencher l'alerte
          cy.get('[data-testid="task-input"]').then(()=>{
              expect(stub.getCall(0)).to.be.calledWith('veuillez entrer une valeur comprise entre 1 et 25 caracteres')
          })
           
          
        }

       } 
        
       
    });
   });

  //  scenario 13 : 
  // it('verifie que si tu rajoute des espaces dans la tache que cela soit pas compter comme des caracteres et que tu ne puisse pas ajouter de tache si il n\'il y a pas d\'autres caracteres texte', () => {
    
  // });

  //  scenario 14 : 
  // it('verifie que si tu laisse des espaces avant - apres que  ceux ci soit corriger', () => {
    
  // });

  // scenario 15 : 
  // it('verifie  que les emiticones, les caracteres speciaux ne puissent pas compromettre la securite les transformer en texte', () => {
    
  // });

  // scenario 16 : 
  // it('verifie que tu ne puisse pas integrer d\'image, alerte apparait si  personne tente de le faire', () => {
    
  // });
});
