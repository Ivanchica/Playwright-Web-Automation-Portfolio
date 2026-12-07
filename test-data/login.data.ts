// imported in test
// tests\public\login-failed-data-driven.spec.ts
export interface InvalidLoginScenario {
  scenario: string;
  username: string;
  password: string;
  expectedError: string;
}

export const INVALID_LOGIN_SCENARIOS: InvalidLoginScenario[] = [
  {
    scenario: 'locked-out user',
    username: process.env.SAUCEDEMO_LOCKED_OUT_USER!,
    password: process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH!,
    expectedError: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    scenario: 'wrong password',
    username: process.env.SAUCEDEMO_STANDARD_USER!,
    password: 'wrong_password_123',
    expectedError: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    scenario: 'empty username and password',
    username: '',
    password: '',
    expectedError: 'Epic sadface: Username is required',
  },
  {
    scenario: 'empty password',
    username: process.env.SAUCEDEMO_STANDARD_USER!,
    password: '',
    expectedError: 'Epic sadface: Password is required',
  },
  {
    scenario: 'empty username',
    username: '',
    password: process.env.SAUCEDEMO_PASSWORD_HAPPY_PATH!,
    expectedError: 'Epic sadface: Username is required',
  },
];