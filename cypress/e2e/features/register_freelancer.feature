Feature: Register Freelance

    Background: User navigate to landing page
    Given User is a guest and User is already at Landing Page Before Login
   
    Scenario: User register as a freelancer
    When Click Register As Freelancer link button on Header Landing Page Before Login
    And User will be redirected to Landing Page Introduction Freelancer
    And Click Register Button
    And User fill the form
    Then User will successfully registered as freelancer
    