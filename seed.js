/* Money记录 · 初始数据（种子）
   这个文件就是「数据初始化」的入口：首次打开应用时自动写入本地存储。
   改完内容后，请把 sw.js 里的 VERSION 改一个值（例如 money-v4 -> money-v5），
   否则手机端可能仍从缓存读取旧版本。

   数据来源：Money记录-初始数据模板.xlsx（2026-12-08 导入）
   钱包 11 条 / 存款 8 笔 / 负债 1 笔

   字段说明：
   wallet   钱包记录  { date:'2026-01-01', amount: 12000, note:'期初余额' }
   deposits 存款      { bank:'网商银行', amount: 100000, rate: 1.55, years: 3, startDate:'2026-01-01', note:'' }
                        rate 为年利率百分数（1.55 表示 1.55%），years 为年限
   debts    负债      { name:'房贷', type:'房贷', principal: 800000, paid: 120000,
                          rate: 4.2, months: 240, monthly: 4900, dueDay: 15, note:'' }
                        monthly 为每期还款额，dueDay 为每月还款日（1-31）
   期初余额的记账方式：金额写「那一刻的账户总余额」，应用会自动算出与上一条的差额。
*/
window.MONEY_SEED = {
  wallet: [
    { date: '2026-01-15', amount: 527683, note: '' },
    { date: '2026-02-15', amount: 606147, note: '' },
    { date: '2026-03-16', amount: 514385, note: '2026-3-9转二哥10万' },
    { date: '2026-04-16', amount: 536539, note: '' },
    { date: '2026-05-16', amount: 570832, note: '' },
    { date: '2026-06-16', amount: 590453, note: '2026-6-16过生日家人发红包6千' },
    { date: '2026-07-20', amount: 614577, note: '2026-7-18多多卖包12000；7-20职称报销入账3400' },
    { date: '2026-08-31', amount: 634583, note: '2026-8-29个人养老金缴纳12000' },
    { date: '2026-09-30', amount: 638396, note: '2026-9-22转丈母娘10000' },
    { date: '2026-10-30', amount: 673776, note: '2026-10-23二大转多多9000' },
    { date: '2026-11-30', amount: 698797, note: '' }
  ],
  deposits: [
    { bank: '网商银行', amount: 10000, rate: 1.4, years: 1, startDate: '2026-11-17', note: '' },
    { bank: '网商银行', amount: 10000, rate: 1.55, years: 2, startDate: '2026-11-17', note: '' },
    { bank: '网商银行', amount: 10000, rate: 1.7, years: 3, startDate: '2026-11-17', note: '' },
    { bank: '网商银行', amount: 60078, rate: 1.7, years: 3, startDate: '2026-11-30', note: '' },
    { bank: '网商银行', amount: 10000, rate: 1.8, years: 5, startDate: '2026-11-06', note: '' },
    { bank: '网商银行', amount: 10000, rate: 1.8, years: 5, startDate: '2026-11-17', note: '' },
    { bank: '新网银行', amount: 5000, rate: 1.9, years: 3, startDate: '2026-12-04', note: '' },
    { bank: '新网银行', amount: 5000, rate: 1.9, years: 3, startDate: '2026-12-05', note: '' }
  ],
  debts: [
    { name: '房贷', type: '房贷', principal: 1100000, paid: 0, rate: 2.6, months: 360, monthly: 5200, dueDay: 20, note: '' }
  ]
};
