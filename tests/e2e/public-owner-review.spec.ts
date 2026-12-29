import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{
  await page.route('**/*.supabase.co/**',route=>route.request().method()==='GET'?route.continue():route.fulfill({status:200,contentType:'application/json',body:'[]'}));
});
test('pricing states currency, third-party exclusions and preserves plan registration',async({page})=>{
 await page.goto('/pricing');
 await expect(page).toHaveTitle('Student Application Plans and Service Fees | UniDoxia');
 await expect(page.getByText(/Your first consultation is free/).first()).toBeVisible();
 await expect(page.getByText(/UniDoxia service plans exclude university application fees/).first()).toBeVisible();
 await expect(page.getByText('Full support with your university applications')).toBeVisible();
 await expect(page.locator('body')).not.toContainText('Pre-departure information with links to GOV.UK');
 await expect(page.getByText('UniDoxia does not give immigration advice or help with visa applications. For visa questions, use GOV.UK or an adviser regulated by the Immigration Advice Authority (IAA, formerly OISC).')).toBeVisible();
 await expect(page.locator('body')).not.toContainText('Full guidance from choosing a course to accepting your offer');
 await expect(page.getByText('Visa and immigration advice is not included. We link to official visa information, which is free for everyone.')).toBeVisible();
 await expect(page.locator('body')).not.toContainText('Visa preparation assistance');
 await expect(page.locator('body')).not.toContainText('Links to official visa information (GOV.UK and university pages)');
 await expect(page.locator('body')).not.toContainText('Full guidance from application to visa');
 await expect(page.locator('body')).not.toContainText('500+ universities');
 await expect(page.getByText('USD',{exact:true})).toHaveCount(2);
 await page.getByRole('button',{name:'Select Plan',exact:true}).click();
 await expect(page).toHaveURL(/\/auth\/signup\?plan=agent_supported/);
});
test('password visibility and feedback ratings have usable names and state',async({page})=>{
 await page.goto('/auth/login');
 await expect(page.getByRole('heading',{level:1})).toHaveText('Sign in to UniDoxia.com');
 await page.getByLabel('Password',{exact:true}).fill('Local QA example');
 const show=page.getByRole('button',{name:'Show password',exact:true});
 await show.focus();await page.keyboard.press('Enter');
 await expect(page.locator('#password')).toHaveAttribute('type','text');
 await expect(page.getByRole('button',{name:'Hide password',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.goto('/feedback');
 const rating=page.getByRole('button',{name:'Rate 4 out of 5',exact:true});
 await rating.focus();await page.keyboard.press('Space');
 await expect(rating).toHaveAttribute('aria-pressed','true');
});
test('visa controls are labelled and onboarding progress has a name',async({page})=>{
 await page.goto('/visa-calculator');
 await expect(page.getByRole('heading',{level:1,name:'Visa information'})).toBeVisible();
 await expect(page.getByText('General information only. UniDoxia does not give visa or immigration advice. Each link goes to an official government website. Rules can change, so check the official page before you apply.')).toBeVisible();
 await expect(page.locator('body')).not.toContainText(/\bELIGIBLE\b|\beligible\b|\bprobability\b|success rate|\bAI\b|\bpredictor\b|probability band|guiding you end to end/i);
 await expect(page.getByRole('link',{name:'Student visa (GOV.UK)',exact:true})).toBeVisible();
 await page.goto('/agents/onboarding');
 await expect(page.getByRole('progressbar',{name:'Onboarding progress'})).toHaveAttribute('aria-valuetext','Step 1 of 2');
});
test('feedback keeps a failed draft and confirms an isolated retry',async({page})=>{
 let submissions=0;
 await page.route('**/rest/v1/profiles*',route=>route.fulfill({status:200,contentType:'application/json',body:'null'}));
 await page.route('**/rest/v1/user_feedback*',route=>{
  submissions++;
  return route.fulfill({status:submissions===1?503:201,contentType:'application/json',body:submissions===1?JSON.stringify({message:'Isolated QA outage'}):'[]'});
 });
 await page.goto('/feedback');
 await page.locator('#category').click();
 await page.getByRole('option',{name:'User Experience',exact:true}).click();
 await page.getByRole('button',{name:'Rate 4 out of 5',exact:true}).click();
 await page.locator('#message').fill('Isolated browser QA draft, no live enquiry.');
 await page.getByRole('button',{name:'Submit Feedback',exact:true}).click();
 await expect(page.getByText('Failed to submit feedback. Please try again.',{exact:true})).toBeVisible();
 await expect(page.locator('#message')).toHaveValue('Isolated browser QA draft, no live enquiry.');
 await page.getByRole('button',{name:'Submit Feedback',exact:true}).click();
 await expect(page.getByText('Thank you for your feedback!',{exact:true})).toBeVisible();
 expect(submissions).toBe(2);
});
