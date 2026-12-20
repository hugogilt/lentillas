import test from 'node:test';
import assert from 'node:assert/strict';
import {days,nextMonth,validate,statistics,validDate} from '../core.mjs';
test('mes natural y años bisiestos',()=>{assert.equal(nextMonth('2026-01-31'),'2026-02-28');assert.equal(nextMonth('2024-01-31'),'2024-02-29');assert.equal(nextMonth('2026-12-20'),'2027-01-20');});
test('días independientes de cambios de hora',()=>{assert.equal(days('2026-03-28','2026-03-30'),2);assert.equal(days('2026-10-24','2026-10-26'),2);});
test('validación de fechas, duplicados y futuro',()=>{assert.equal(validDate('2026-02-30'),false);assert.throws(()=>validate({version:1,starts:['2026-02-30']}));assert.throws(()=>validate({version:1,starts:['2026-01-01','2026-01-01']}));assert.throws(()=>validate({version:1,starts:['2027-01-01']},'2026-12-20'));assert.deepEqual(validate({version:1,starts:['2026-02-01','2026-01-01']} ).starts,['2026-01-01','2026-02-01']);});
test('solo cuenta ciclos completados',()=>{const s=statistics(['2026-01-01','2026-02-01','2026-03-15'],'2026-03-20');assert.equal(s.count,2);assert.equal(s.average,36.5);assert.equal(s.median,36.5);assert.equal(s.max,42);assert.equal(s.min,31);assert.equal(s.onTime,1);assert.equal(s.excess,14);assert.equal(s.current,5);assert.equal(s.due,'2026-04-15');});
test('sin historial y primer par',()=>{assert.equal(statistics([]).average,null);assert.equal(statistics(['2026-12-20'],'2026-12-20').current,0);assert.equal(statistics(['2026-12-20'],'2026-12-20').count,0);});
