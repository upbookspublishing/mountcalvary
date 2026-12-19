import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign, convertAmount, daysRemaining, progressPercent, validRate, currencyForLanguage, donationAmounts, paypalLinkForLanguage, recurringLinkForLanguage, suggestedDonationAmount, zelleAvailableForLanguage } from '../src/config/campaign';
describe('campaign amounts', () => {
  test('Portuguese donations start at BRL 50 per month', () => { assert.equal(donationAmounts.BRL[0], 50); assert.equal(suggestedDonationAmount.BRL, 250); });
  test('English donations start at USD 50 per month', () => { assert.equal(donationAmounts.USD[0], 50); assert.equal(suggestedDonationAmount.USD, 100); });
  test('English recurring partner destination is the approved TLCC PayPal link', () => { assert.equal(recurringLinkForLanguage('EN'), paypalLinkForLanguage('EN')); assert.equal(recurringLinkForLanguage('EN'), 'https://www.paypal.com/donate/?hosted_button_id=BJ3698FDHT8ZG'); });
  test('Zelle is unavailable in English but remains in Portuguese', () => { assert.equal(zelleAvailableForLanguage('EN'), false); assert.equal(zelleAvailableForLanguage('PT'), true); });
  test('Portuguese must not offer the recurring destination', () => assert.equal(recurringLinkForLanguage('PT'), ''));
  test('devotional recurring gift amount is USD 40', () => assert.equal(campaign.devotionalGift.recurringAmountUsd, 40));
  test('devotional one-time gift must be above USD 100', () => assert.equal(campaign.devotionalGift.oneTimeAboveUsd, 100));
  test('final building price is BRL 4000000', () => { assert.equal(campaign.baseCurrency, 'BRL'); assert.equal(campaign.totalBuildingGoal, 4000000); });
  test('already paid is BRL 690000', () => { assert.equal(campaign.baseCurrency, 'BRL'); assert.equal(campaign.alreadyPaidAmount, 690000); });
  test('building progress is calculated as 17.25 percent', () => assert.equal(progressPercent(campaign.alreadyPaidAmount, campaign.totalBuildingGoal), 17.25));
  test('December 31 2026 goal is BRL 79000', () => { assert.equal(campaign.yearEndSprintGoal, 79000); assert.equal(campaign.yearEndCurrency, 'BRL'); });
  test('crucial hero goal matches the central BRL 79000 goal', () => { assert.equal(campaign.crucialYearEndGoal, campaign.yearEndSprintGoal); assert.equal(campaign.crucialYearEndGoal, 79000); assert.equal(campaign.yearEndCurrency, 'BRL'); });
  test('English TLCC PayPal destination is approved', () => assert.equal(paypalLinkForLanguage('EN'), 'https://www.paypal.com/donate/?hosted_button_id=BJ3698FDHT8ZG'));
  test('Portuguese must not offer the TLCC PayPal destination', () => assert.equal(paypalLinkForLanguage('PT'), ''));
  test('English converts all four amounts from BRL to USD', () => {
    for (const [amount, source, expected] of [
      [campaign.totalBuildingGoal, campaign.baseCurrency, 4000000 / 5.69],
      [campaign.alreadyPaidAmount, campaign.baseCurrency, 690000 / 5.69],
      [campaign.yearEndSprintGoal, campaign.yearEndCurrency, 79000 / 5.69],
      [campaign.crucialYearEndGoal, campaign.yearEndCurrency, 79000 / 5.69],
    ] as const) assert.ok(Math.abs(convertAmount(amount, source, 'USD', 5.69) - expected) < 0.001);
  });
  test('English 2026 goal follows the supplied exchange rate rather than a fixed USD goal', () => {
    assert.equal(convertAmount(campaign.yearEndSprintGoal, campaign.yearEndCurrency, 'USD', 5), 15800);
    assert.equal(convertAmount(campaign.yearEndSprintGoal, campaign.yearEndCurrency, 'USD', 4), 19750);
  });
  test('Portuguese highlights BRL', () => assert.equal(currencyForLanguage('PT'), 'BRL'));
  test('English highlights USD', () => assert.equal(currencyForLanguage('EN'), 'USD'));
  test('Facebook destination is official', () => assert.equal(campaign.socials.facebook, 'https://www.facebook.com/cogicmontecalvario/'));
  test('Instagram destination is official', () => assert.equal(campaign.socials.instagram, 'https://www.instagram.com/cogicmontecalvario/'));
  test('fallback rate converts 100k USD to 569k BRL', () => assert.equal(convertAmount(100000, 'USD', 'BRL', 5.69), 569000));
  test('BRL base reverses conversion', () => assert.ok(Math.abs(convertAmount(569000, 'BRL', 'USD', 5.69) - 100000) < 0.01));
  test('unavailable and invalid rates use 5.69', () => { for (const value of [undefined, NaN, 0, -5, 'bad']) assert.equal(validRate(value), 5.69); });
  test('deadline is December 31 and never becomes negative', () => { assert.equal(daysRemaining(new Date('2026-12-30T23:59:59-03:00')), 1); assert.equal(daysRemaining(new Date('2027-01-02')), 0); });
  test('do not invent sprint receipts', () => assert.equal(campaign.sprintRaisedAmount, null));
  test('official PIX destination', () => assert.equal(campaign.pixKey, 'parceirosmontecalvario@gmail.com'));
  test('official Zelle destination', () => assert.equal(campaign.zelleAddress, 'eneasfrancisco@hotmail.com'));
  test('official WhatsApp uses Brazil country code', () => assert.equal(campaign.paymentLinks.whatsapp, 'https://wa.me/5511942274901'));
  test('both languages use the approved video for now', () => { assert.equal(campaign.videos.PT, 'https://www.youtube.com/embed/HsdcqlBABCU'); assert.equal(campaign.videos.EN, 'https://www.youtube.com/embed/HsdcqlBABCU'); });
});
