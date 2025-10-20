// 간단한 데이터 모델과 AI 분석 유틸리티
export const mockData = {
  transactions: [
    { type: 'income', category: '매출', amount: 150000, date: '2025-08-02', memo: '오늘 매출' },
    { type: 'expense', category: '재료비', amount: 45000, date: '2025-08-02', memo: '재료 구매' },
    { type: 'income', category: '매출', amount: 200000, date: '2025-08-01', memo: '어제 매출' },
    { type: 'expense', category: '인건비', amount: 100000, date: '2025-08-01', memo: '아르바이트비' },
    { type: 'income', category: '매출', amount: 180000, date: '2025-07-31', memo: '매출' },
    { type: 'expense', category: '임대료', amount: 150000, date: '2025-07-31', memo: '월 임대료' },
  ],
  
  monthlyStats: {
    totalIncome: 2500000,
    totalExpense: 1200000,
    netProfit: 1300000,
    previousMonth: {
      totalIncome: 2200000,
      totalExpense: 1100000,
      netProfit: 1100000,
    }
  },

  categoryBreakdown: {
    expense: {
      '재료비': 450000,
      '인건비': 300000,
      '임대료': 150000,
      '광고비': 80000,
      '통신비': 50000,
      '기타': 70000,
    }
  }
};

// AI 분석 함수 (실제로는 GPT API를 사용할 수 있음)
export const generateAIReport = (data) => {
  const { monthlyStats, categoryBreakdown } = data;
  const profitGrowth = ((monthlyStats.netProfit - monthlyStats.previousMonth.netProfit) / monthlyStats.previousMonth.netProfit * 100).toFixed(1);
  const profitMargin = (monthlyStats.netProfit / monthlyStats.totalIncome * 100).toFixed(1);
  
  // 최대 지출 카테고리 찾기
  const maxExpenseCategory = Object.entries(categoryBreakdown.expense)
    .sort(([,a], [,b]) => b - a)[0];
  
  const maxExpensePercentage = (maxExpenseCategory[1] / monthlyStats.totalExpense * 100).toFixed(1);

  return {
    profitAnalysis: `이번 달 순이익은 ${monthlyStats.netProfit.toLocaleString()}원으로 전월 대비 ${profitGrowth}% ${profitGrowth > 0 ? '증가' : '감소'}했습니다. 수익률은 ${profitMargin}%로 ${profitMargin > 30 ? '양호한' : profitMargin > 20 ? '보통의' : '개선이 필요한'} 수준입니다.`,
    
    improvement: `${maxExpenseCategory[0]} 비중이 ${maxExpensePercentage}%로 높습니다. ${maxExpenseCategory[0] === '재료비' ? '공급업체 다변화를 통한 원가 절감' : maxExpenseCategory[0] === '인건비' ? '업무 효율성 개선을 통한 인건비 최적화' : '해당 비용의 효율성 검토'}를 검토해보세요.`,
    
    forecast: `현재 추세를 유지하면 다음 달 순이익 ${Math.round(monthlyStats.netProfit * 1.05).toLocaleString()}원 달성이 가능할 것으로 예상됩니다.`,
    
    metrics: {
      profitMargin: `${profitMargin}%`,
      growth: `${profitGrowth > 0 ? '+' : ''}${profitGrowth}%`,
      expenseRatio: `${maxExpensePercentage}%`,
      operatingDays: '26일'
    }
  };
};
