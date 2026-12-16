/**
 * UI E2E test with account cleanup in afterEAch
 * https://practice.expandtesting.com/notes/app
 */

import { test , expect } from '../../fixtures/etnotes-ui.fixture';

test.afterEach(async ( { etNotesProfilePage }, testInfo) => {
    // If the test passed, the final test.step already deleted the account (skips the 2 seconds wait)
    if (testInfo.status === testInfo.expectedStatus) return;
    
    // Delete account only if it wasn't done in "user can delete account" test 
    // Wait up to 2 seconds for the button to appear.
    // If it doesn't appear (e.g., redirected to /login), catch the timeout and move on.
    try {
        await etNotesProfilePage.goto();
        await etNotesProfilePage.deleteAccountButton.waitFor({ state: 'visible', timeout: 2000 });
        await etNotesProfilePage.deleteAccount();
    } catch {
        // Button never appeared (user was already deleted/logged out) — safely ignore
    }
});

test('Full UI e2e: register, login, create note, delete note, delete account', async( { page, etNotesLoginPage, etNotesRegisterPage, etNotesNotesPage, etNotesProfilePage }) => {
    // Unique user credentials and note titles per browser/run
    const randomNum = Math.floor(Math.random() * 8001) + 1000;
    const randomLetters = Math.random().toString(36).replace(/[^a-z]/g, '').slice(0, 2);
    const randomId = randomLetters + randomNum;
    const userEmail = `e2e.user.${randomId}@example.com`;
    const userPassword = 'Password123!';
    const userName =  `Any ${randomId}`;
    const noteTitle = `Note ${randomId}`;
    const noteDescription = 'Test Note created after UI login';

    await test.step('user can register', async () => {
        await etNotesRegisterPage.goto();
        await etNotesRegisterPage.register(userEmail, userPassword, userName);
        await expect(etNotesRegisterPage.registerAlert).toBeVisible();
        await expect(etNotesRegisterPage.gotoLoginButton).toBeVisible();
        await expect(etNotesRegisterPage.registerAlert).toHaveText('User account created successfullyClick here to Log In');
    });

    await test.step('user can login', async () => {
        await etNotesRegisterPage.gotoLogin();
        await etNotesLoginPage.login(userEmail, userPassword);
        await expect(page).toHaveURL('https://practice.expandtesting.com/notes/app');
    });

    await test.step('user can add a note', async() => {
        await etNotesNotesPage.addNewNote(noteTitle, noteDescription);
        await etNotesNotesPage.expectNoteVisible(noteTitle, noteDescription);
    });

    await test.step('user can delete a note', async() => {
        await etNotesNotesPage.deleteNote(noteTitle);
        await etNotesNotesPage.expectNoteDeleted(noteTitle);
    });

    await test.step('user can delete account', async() => {
        await etNotesNotesPage.gotoProfile();
        await expect(page).toHaveURL('https://practice.expandtesting.com/notes/app/profile');
        await etNotesProfilePage.deleteAccount();
        await expect(page).toHaveURL('https://practice.expandtesting.com/notes/app/login');
        await expect(etNotesLoginPage.alertMessage).toHaveText('Your account has been deleted. You should create a new account to continue.');
        await etNotesLoginPage.login(userEmail, userPassword);
        await expect(etNotesLoginPage.alertMessage).toHaveText('Incorrect email address or password');
    });
});