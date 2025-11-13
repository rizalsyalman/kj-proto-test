Cypress.Commands.add('SetCalendarMonth', (selector, dateString) => {
  cy.log('And Select Start Date');
  const startDate = Number(dayjs().year()) - +dateString.split('/')[0];
  cy.get(selector).find('.mx-input-wrapper').click();
  cy.wait(3000); //NOTE need to wait for animation
  for (let i = 0; i < startDate; i++) {
    cy.get('.mx-btn-icon-double-left').first().click();
    cy.wait(500);
  }
  cy.get(`[data-month="${+dateString.split('/')[1] - 1}"]`).click();
  cy.wait(2000);
});

// commands.js
Cypress.Commands.add('generateProfilePhoto', () => {
  const fileName = `profile_${Date.now()}.jpg`;
  const imageUrl = faker.image.avatar();

  cy.request({ url: imageUrl, encoding: 'binary' })
    .then((res) => cy.writeFile(`cypress/fixtures/${fileName}`, res.body, 'binary'));

  return cy.wrap(fileName);
});
