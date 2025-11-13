const fs = require('fs');
const path = require('path');
const { faker } = require('@faker-js/faker');

if (!process.env.ACCOUNT_FAKE) {
  throw new Error("Environment variable 'ACCOUNT_FAKE' is not set.");
}

const filePath = path.join(__dirname, 'cypress/fixtures/accounts.json');
const data = fs.readFileSync(filePath, 'utf8');
let accounts = JSON.parse(data);

const VALID_PROJECT_TITLE = `Klikjob Auction ${process.env.ACCOUNT_FAKE}`;
const VALID_PAW_NAME_1 = `Klikjob PAW ${process.env.ACCOUNT_FAKE}1`;
const VALID_PAW_NAME_2 = `Klikjob PAW ${process.env.ACCOUNT_FAKE}2`;
const VALID_PAW_NAME_3 = `Klikjob PAW ${process.env.ACCOUNT_FAKE}3`;
const VALID_EMAIL_BUYER = faker.internet
  .email({
    allowSpecialCharacters: false,
    provider: 'xfakerjs.dev',
  })
  .toLowerCase();
const VALID_EMAIL_BUYER_2 = faker.internet
  .email({
    allowSpecialCharacters: false,
    provider: 'xfakerjs.dev',
  })
  .toLowerCase();
const VALID_EMAIL_FREELANCER = faker.internet
  .email({
    allowSpecialCharacters: false,
    provider: 'xfakerjs.dev',
  })
  .toLowerCase();
const VALID_EMAIL_FREELANCER_2 = faker.internet
  .email({
    allowSpecialCharacters: false,
    provider: 'xfakerjs.dev',
  })
  .toLowerCase();
const VALID_EMAIL_FREELANCER_3 = faker.internet
  .email({
    allowSpecialCharacters: false,
    provider: 'xfakerjs.dev',
  })
  .toLowerCase();

const VALID_PASSWORD = 'StrongPassword123!';
const VALID_PHONE_NUMBER_BUYER = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const VALID_PHONE_NUMBER_BUYER_2 = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const VALID_PHONE_NUMBER_FREELANCER_1 = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const VALID_PHONE_NUMBER_FREELANCER_2 = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const VALID_PHONE_NUMBER_FREELANCER_3 = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const NEW_VALID_PHONE_NUMBER_FREELANCER_1 = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const NEW_VALID_PHONE_NUMBER_FREELANCER_2 = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const NEW_VALID_PHONE_NUMBER_FREELANCER_3 = faker.number.int({ min: 100000000, max: 99999999999999 }).toString();
const VALID_USERNAME = `${faker.person.firstName()}${faker.number.int({ max: 999 })}`;
const VALID_USERNAME_BUYER = `${faker.person.firstName()}${faker.number.int({ max: 999 })}`;
const VALID_USERNAME_BUYER_2 = `${faker.person.firstName()}${faker.number.int({ max: 999 })}`;
const VALID_USERNAME_2 = `${faker.person.firstName()}${faker.number.int({ max: 999 })}`;
const VALID_USERNAME_3 = `${faker.person.firstName()}${faker.number.int({ max: 999 })}`;
const VALID_CUSTOM_DESCRIPTION = `Valid custom description for ${process.env.ACCOUNT_FAKE} Klikjob Apps`;

const B_FAKER = {
  KEY: `B_FAKER_${process.env.ACCOUNT_FAKE}`,
  VALID_PHONE_NUMBER_BUYER: VALID_PHONE_NUMBER_BUYER,
  VALID_PASSWORD_BUYER: VALID_PASSWORD,
  VERIFICATION_METHOD: 'Email',
  VALID_CONFIRM_PASSWORD_BUYER: VALID_PASSWORD,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  VALID_EMAIL_BUYER: VALID_EMAIL_BUYER,
  VALID_USERNAME: VALID_USERNAME_BUYER,
};

const B_FAKER2 = {
  KEY: `B_FAKER_${process.env.ACCOUNT_FAKE}`,
  VALID_PHONE_NUMBER_BUYER: VALID_PHONE_NUMBER_BUYER_2,
  VALID_PASSWORD_BUYER: VALID_PASSWORD,
  VERIFICATION_METHOD: 'Email',
  VALID_CONFIRM_PASSWORD_BUYER: VALID_PASSWORD,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  VALID_EMAIL_BUYER: VALID_EMAIL_BUYER_2,
  VALID_USERNAME: VALID_USERNAME_BUYER_2,
};

const P_FAKER = {
  KEY: `P_FAKER_${process.env.ACCOUNT_FAKE}`,
  VALID_EMAIL_FREELANCER: VALID_EMAIL_FREELANCER,
  VALID_PASSWORD_FREELANCER: VALID_PASSWORD,
  VALID_CONFIRM_PASSWORD: VALID_PASSWORD,
  VALID_USERNAME: VALID_USERNAME,
  VERIFICATION_METHOD: 'Email',
  VALID_PHONE_NUMBER: VALID_PHONE_NUMBER_FREELANCER_1,
  NEW_VALID_PHONE_NUMBER: NEW_VALID_PHONE_NUMBER_FREELANCER_1,
  VALID_LICENSE_EXPIRY_DATE: '30/07/2026',
  LICENSE_CERTIFICATION_A: 'Adobe Ilustrator Class\nAdobe\nPublished Jan 2023 - Jul 2026',
  VALID_PAW_NAME: VALID_PAW_NAME_1,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  INVALID_BOOKING_TIME: 'Current Time - 8 hour',
  INVALID_BOOKING_DATE: 'Current date - 1 days',
  VALID_BOOKING_TIME: 'Current time + 0 hour',
  VALID_BOOKING_DATE: 'Current date + 1 days',
};

const P_FAKER2 = {
  KEY: `P_FAKER_${process.env.ACCOUNT_FAKE}2`,
  VALID_EMAIL_FREELANCER: VALID_EMAIL_FREELANCER_2,
  VALID_PASSWORD_FREELANCER: VALID_PASSWORD,
  VALID_CONFIRM_PASSWORD: VALID_PASSWORD,
  VALID_USERNAME: VALID_USERNAME_2,
  VERIFICATION_METHOD: 'Email',
  VALID_PHONE_NUMBER: VALID_PHONE_NUMBER_FREELANCER_2,
  NEW_VALID_PHONE_NUMBER: NEW_VALID_PHONE_NUMBER_FREELANCER_2,
  VALID_LICENSE_EXPIRY_DATE: '30/07/2026',
  LICENSE_CERTIFICATION_A: 'Adobe Ilustrator Class\nAdobe\nPublished Jan 2023 - Jul 2026',
  VALID_PAW_NAME: VALID_PAW_NAME_2,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  INVALID_BOOKING_TIME: 'Current Time - 8 hour',
  INVALID_BOOKING_DATE: 'Current date - 1 days',
  VALID_BOOKING_TIME: 'Current time + 0 hour',
  VALID_BOOKING_DATE: 'Current date + 1 days',
};

const P_FAKER3 = {
  KEY: `P_FAKER_${process.env.ACCOUNT_FAKE}3`,
  VALID_EMAIL_FREELANCER: VALID_EMAIL_FREELANCER_3,
  VALID_PASSWORD_FREELANCER: VALID_PASSWORD,
  VALID_CONFIRM_PASSWORD: VALID_PASSWORD,
  VALID_USERNAME: VALID_USERNAME_3,
  VERIFICATION_METHOD: 'Email',
  VALID_PHONE_NUMBER: VALID_PHONE_NUMBER_FREELANCER_3,
  NEW_VALID_PHONE_NUMBER: NEW_VALID_PHONE_NUMBER_FREELANCER_3,
  VALID_LICENSE_EXPIRY_DATE: '30/07/2026',
  LICENSE_CERTIFICATION_A: 'Adobe Ilustrator Class\nAdobe\nPublished Jan 2023 - Jul 2026',
  VALID_PAW_NAME: VALID_PAW_NAME_3,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  INVALID_BOOKING_TIME: 'Current Time - 8 hour',
  INVALID_BOOKING_DATE: 'Current date - 1 days',
  VALID_BOOKING_TIME: 'Current time + 0 hour',
  VALID_BOOKING_DATE: 'Current date + 1 days',
};

const O_FAKER = {
  KEY: `O_FAKER_${process.env.ACCOUNT_FAKE}`,
  VALID_EMAIL_FREELANCER: VALID_EMAIL_FREELANCER,
  VALID_PASSWORD_FREELANCER: VALID_PASSWORD,
  VALID_EMAIL_BUYER: VALID_EMAIL_BUYER,
  VALID_PASSWORD_BUYER: VALID_PASSWORD,
  VALID_PAW_NAME: VALID_PAW_NAME_1,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  VALID_USERNAME: VALID_USERNAME,
  INVALID_PAW_NAME: 'xyc',
  LICENSE_CERTIFICATION_A: 'Adobe Ilustrator Class\nAdobe\nPublished Jan 2023 - Jul 2026',
  REVISION: '1',
  VALID_CUSTOM_DESCRIPTION: VALID_CUSTOM_DESCRIPTION,
  INVALID_BOOKING_TIME: 'Current Time - 8 hour',
  INVALID_BOOKING_DATE: 'Current date - 1 days',
  VALID_BOOKING_TIME: 'Current time + 0 hour',
  VALID_BOOKING_DATE: 'Current date + 1 days',
};

const O_FAKER_DRIVER = {};

const PY_FAKER = {
  KEY: `PY_FAKER_${process.env.ACCOUNT_FAKE}`,
  VALID_EMAIL_FREELANCER: VALID_EMAIL_FREELANCER,
  VALID_PASSWORD_FREELANCER: VALID_PASSWORD,
  VALID_EMAIL_BUYER: VALID_EMAIL_BUYER,
  VALID_PASSWORD_BUYER: VALID_PASSWORD,
  VALID_USERNAME: VALID_USERNAME,
  INVALID_PAW_NAME: 'xyc',
  REVISION: '1',
  INVALID_CVV_CVC: '13',
  VALID_PAW_NAME: VALID_PAW_NAME_1,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  LICENSE_CERTIFICATION_A: 'Adobe Ilustrator Class\nAdobe\nPublished Jan 2023 - Jul 2026',
  VALID_CUSTOM_DESCRIPTION: VALID_CUSTOM_DESCRIPTION,
};

const OC_FAKER = {
  KEY: `OC_FAKER_${process.env.ACCOUNT_FAKE}`,
  VALID_EMAIL_FREELANCER: VALID_EMAIL_FREELANCER,
  VALID_PASSWORD_FREELANCER: VALID_PASSWORD,
  VALID_EMAIL_BUYER: VALID_EMAIL_BUYER,
  VALID_PASSWORD_BUYER: VALID_PASSWORD,
  VALID_USERNAME: VALID_USERNAME,
  INVALID_PAW_NAME: 'xyc',
  VALID_PAW_NAME: VALID_PAW_NAME_1,
  VALID_PROJECT_TITLE: VALID_PROJECT_TITLE,
  LICENSE_CERTIFICATION_A: 'Adobe Ilustrator Class\nAdobe\nPublished Jan 2023 - Jul 2026',
  VALID_CUSTOM_DESCRIPTION: VALID_CUSTOM_DESCRIPTION,
  VALID_BOOKING_TIME: 'Current time + 0 hour',
  INVALID_BOOKING_TIME: 'Current Time - 8 hour',
  INVALID_BOOKING_DATE: 'Current date - 1 days',
  VALID_BOOKING_DATE: 'Current date + 1 days',
};

function insertAccount(insertedAccount) {
  const existingIndex = accounts.findIndex(account => account.KEY === insertedAccount.KEY);

  if (existingIndex === -1) {
    accounts.push(insertedAccount);
    console.log(`Added new account with KEY: ${insertedAccount.KEY}`);
  }

  console.log(insertedAccount);

  fs.writeFileSync(filePath, JSON.stringify(accounts, null, 2), 'utf8');

  console.log(`Accounts ${insertedAccount.KEY} inserted successfully.`);
}

insertAccount(B_FAKER);
insertAccount(P_FAKER);
insertAccount(P_FAKER2);
insertAccount(P_FAKER3);
insertAccount(O_FAKER);
insertAccount(PY_FAKER);
insertAccount(OC_FAKER);
