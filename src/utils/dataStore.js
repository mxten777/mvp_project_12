// 로컬 저장소를 사용한 간단한 데이터 관리
const STORAGE_KEY = 'aiLedgerData';

// 초기 데이터
const initialData = {
  transactions: [
    { id: 1, type: 'income', category: '매출', amount: 150000, date: '2025-08-02', memo: '오늘 매출' },
    { id: 2, type: 'expense', category: '재료비', amount: 45000, date: '2025-08-02', memo: '재료 구매' },
    { id: 3, type: 'income', category: '매출', amount: 200000, date: '2025-08-01', memo: '어제 매출' },
  ],
  settings: {
    categories: {
      income: ['매출', '이자수익', '기타수입'],
      expense: ['재료비', '인건비', '임대료', '광고비', '통신비', '기타']
    }
  }
};

// 데이터 불러오기
export const loadData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialData;
  } catch (error) {
    console.error('데이터 로드 실패:', error);
    return initialData;
  }
};

// 데이터 저장하기
export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('데이터 저장 실패:', error);
    return false;
  }
};

// 새 거래 추가
export const addTransaction = (transaction) => {
  const data = loadData();
  const newTransaction = {
    ...transaction,
    id: Date.now(),
    date: new Date().toISOString().split('T')[0]
  };
  
  data.transactions.unshift(newTransaction);
  saveData(data);
  return newTransaction;
};

// 거래 삭제
export const deleteTransaction = (id) => {
  const data = loadData();
  data.transactions = data.transactions.filter(t => t.id !== id);
  saveData(data);
  return true;
};

// 통계 계산
export const calculateStats = () => {
  const data = loadData();
  const today = new Date().toISOString().split('T')[0];
  const thisMonth = today.substring(0, 7); // YYYY-MM
  
  // 오늘 통계
  const todayTransactions = data.transactions.filter(t => t.date === today);
  const todayIncome = todayTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const todayExpense = todayTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  // 이번 달 통계
  const monthlyTransactions = data.transactions.filter(t => t.date.startsWith(thisMonth));
  const monthlyIncome = monthlyTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpense = monthlyTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  // 카테고리별 지출
  const categoryExpenses = {};
  monthlyTransactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + t.amount;
    });
  
  return {
    today: {
      income: todayIncome,
      expense: todayExpense,
      net: todayIncome - todayExpense
    },
    monthly: {
      income: monthlyIncome,
      expense: monthlyExpense,
      net: monthlyIncome - monthlyExpense
    },
    categoryExpenses,
    recentTransactions: data.transactions.slice(0, 5)
  };
};
