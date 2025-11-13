 class registerFreelancePage {
    elements = {
        joinFreelanceBtn : '[data-cy="join-as-freelancer"]',
        registerFreelacerBtn : '[data-cy="button-component-REGISTER"]',
        insideWorkSelect : '[data-cy="inside-worker"]',
        addPhotoProfile : '[data-cy="add-profile-photo"]',
        hidePhotoProfile : '[data-cy="check-hide-photo"]',
        inputUsername: '[data-cy="input-username"]',
        inputFirstname: '[data-cy="input-firstname"]',
        inputLastname: '[data-cy="input-lastname"]',
        inputEmailRegis: '[data-cy="input-email-register"]',
        inputBirthDateRegis: '[data-cy="input-date"]',
        inputPhoneNumber: '[data-cy="input-phone-number"]',
        genderInput: '[data-cy="gender-input"]',
        inputNationality: '[data-cy="wrap-nationality"]',
        inputSearchLocation: '[data-cy="input-search-location"]',
        inputCountry: '[data-cy="country-input"]',
        inputProvince: '[data-cy="province-input"]',
        inputCity: '[data-cy="city-input"]',
        inputLocation: '[data-cy="location"]',
        inputTimezone: '[data-cy="timezone-input"]',
        inputLanguage: '[data-cy="wrap-language"]',
        inputLangLevel: '[data-cy="language-level-input"]',
        inputUniv: '[data-cy="wrap-university"]',
        inputEduStartDay: '[data-cy="input-month-start-edu"]',
        inputEduEndDay: '[data-cy="input-month-end-edu"]',
        inputMajor: '[data-cy="input-major"]',
        continueRegisFreelancebtn: '[data-cy="button-submit-register-freelancer-one"]',
        savePhotoProfilebtn: '[data-cy="submit-profile-photo"]',
    }
    
    navigateUrl(){
        cy.visit('/')
    }
    verifyLandingPage(){
        cy.get(this.elements.joinFreelanceBtn).should('be.visible');
    }
    clickJoinFreelance(){
        cy.get(this.elements.joinFreelanceBtn).should('be.visible').click();
        cy.get(this.elements.registerFreelacerBtn).should('be.visible').click();
    }
    clickRegisterBtn(){
        cy.get(this.elements.registerFreelacerBtn).click();
        cy.get(this.elements.insideWorkSelect).should('be.visible').click();
        cy.get(this.elements.inputFirstname).should('exist');
    }
    // fillFreelancerForm(user, photoProfile){
    //     cy.get(this.elements.inputFirstname).should('be.visible').type(user.firstname);
    //     cy.get(this.elements.inputLastname).should('be.visible').type(user.lastname);
    //     cy.get(this.elements.addPhotoProfile).should('be.visible').click()
    //     .attachFille(photoProfile)
        
    // }
}
const registerFreelancerPage = new registerFreelancePage();
export default registerFreelancerPage;