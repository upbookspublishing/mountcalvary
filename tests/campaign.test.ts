import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign, convertAmount, daysRemaining, progressPercent, validRate } from '../src/config/campaign';
describe('campaign amounts', () => {
  test('building goal is four million USD', () => { assert.equal(campaign.baseCurrency, 'USD'); assert.equal(campaign.totalBuildingGoal, 4000000); });
  test('already paid is 2.8 million, or 70 percent', () => { assert.equal(campaign.alreadyPaidAmount, 2800000); assert.equal(progressPercent(campaign.alreadyPaidAmount, campaign.totalBuildingGoal), 70); });
  test('year end goal is 100k', () => assert.equal(campaign.yearEndSprintGoal, 100000));
  test('fallback rate converts 100k USD to 569k BRL', () => assert.equal(convertAmount(100000, 'USD', 'BRL', 5.69), 569000));
  test('BRL base reverses conversion', () => assert.ok(Math.abs(convertAmount(569000, 'BRL', 'USD', 5.69) - 100000) < 0.01));
  test('unavailable and invalid rates use 5.69', () => { for (const value of [undefined, NaN, 0, -5, 'bad']) assert.equal(validRate(value), 5.69); });
  test('deadline is December 31 and never becomes negative', () => { assert.equal(daysRemaining(new Date('2026-12-30T23:59:59-03:00')), 1); assert.equal(daysRemaining(new Date('2027-01-02')), 0); });
  test('do not invent sprint receipts', () => assert.equal(campaign.sprintRaisedAmount, null));
  test('official PIX destination', () => assert.equal(campaign.pixKey, 'parceirosmontecalvario@gmail.com'));
  test('official Zelle destination', () => assert.equal(campaign.zelleAddress, 'eneasfrancisco@hotmail.com'));
  test('official WhatsApp uses Brazil country code', () => assert.equal(campaign.paymentLinks.whatsapp, 'https://wa.me/5511942274901'));
});
