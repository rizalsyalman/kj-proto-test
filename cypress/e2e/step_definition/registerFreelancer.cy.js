import { Given,When,Then } from "@badeball/cypress-cucumber-preprocessor";
import registerFreelancerPage from "../../pages/registerFreelancerPage.js";

Given("User is a guest and User is already at Landing Page Before Login",() =>{
    registerFreelancerPage.navigateUrl()
    registerFreelancerPage.verifyLandingPage()
})

When("Click Register As Freelancer link button on Header Landing Page Before Login",() =>{
    registerFreelancerPage.clickJoinFreelance()
})