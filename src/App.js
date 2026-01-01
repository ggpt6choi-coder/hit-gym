import React, { useState, useEffect } from 'react';
import './App.css';
import { database, ref, set, onValue, runTransaction } from './firebase.js';

const App = () => {
  // 기존 상태
  const [darkMode, setDarkMode] = useState(false);
  const [weekNum, setWeekNum] = useState(0);
  const [dates, setDates] = useState([]);
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState([]);

  // 모달 상태 추가
  const [showModal, setShowModal] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [monthlyData, setMonthlyData] = useState([]);
  const [rankCnt, setRankCnt] = useState([]);

  // Year Separation Logic
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [isSummaryMode, setIsSummaryMode] = useState(false);
  const START_DATE = new Date(2024, 11, 30);

  const YEAR_RANGES = {
    2025: { startWeek: 0, endWeek: 52 },
    2026: { startWeek: 52, endWeek: 110 }
  };

  const getYearFromWeek = (week) => {
    if (week === 52) {
      return selectedYear === 2026 ? 2026 : 2025;
    }
    if (week < 52) return 2025;
    return 2026;
  };

  const handleYearClick = (year) => {
    setSelectedYear(year);
    // If clicking past year (2025), show summary mode by default
    if (year < currentYear) {
      setIsSummaryMode(true);
    } else {
      setIsSummaryMode(false);
      // For current year, go to latest or start? 
      // Let's go to start of 2026 (week 52/53) for consistency or keep current if valid?
      // Simplest: Go to start of that year.
      setWeekNum(YEAR_RANGES[year].startWeek);
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'light' : 'dark'
    );
  };

  // 현재 주차를 계산하는 함수
  const getCurrentWeekNumber = () => {
    const currentDate = new Date();
    const startDate = new Date(2024, 11, 30);

    // console.log(Math.floor(currentDate - startDate));
    const days = Math.floor((currentDate - startDate) / (24 * 60 * 60 * 1000));
    // 8, 9, 10, 11, 12, 13, 14
    const weeks = Math.floor(days / 7);
    // console.log(weeks);
    // console.log(days);
    if (days < 8) {
      return days % 7 == 0 ? weeks - 1 : weeks;
    }
    return weeks;
  };

  useEffect(() => {
    // 초기 데이터 로드 등 필요한 작업 수행
    const currentWeek = getCurrentWeekNumber();
    setWeekNum(currentWeek);
    setSelectedYear(getYearFromWeek(currentWeek));
  }, []);

  // When selectedYear changes, jump to start of that year if current week is not in range
  useEffect(() => {
    if (!YEAR_RANGES[selectedYear]) return;

    const range = YEAR_RANGES[selectedYear];
    if (weekNum < range.startWeek || weekNum > range.endWeek) {
      setWeekNum(range.startWeek);
    }
  }, [selectedYear]);

  // Firebase 데이터 로드 (기존 코드 유지)
  useEffect(() => {
    const usersRef = ref(database, 'users/');
    const totalRef = ref(database, 'total/');
    const recordsRef = ref(database, 'records/');

    const unsubscribeUsers = onValue(usersRef, (snapshot) =>
      setUsers(snapshot.val() || [])
    );
    const unsubscribeTotal = onValue(totalRef, (snapshot) =>
      setMonthlyData(snapshot.val() || [])
    );
    const unsubscribeRecords = onValue(recordsRef, (snapshot) => {
      const val = snapshot.val() || [];
      setDates(val);

      // Dynamically Adjust Year Ranges based on Data?
      // Actually, let's keep the hardcoded for now or use the data to verify?
      // Hardcoded is safer for immediate user request, assuming regular weekly data.
    });

    return () => {
      unsubscribeUsers();
      unsubscribeTotal();
      unsubscribeRecords();
    };
  }, []);

  useEffect(() => { }, [weekNum, rankCnt]);

  const getYearlyTotal = (year) => {
    const stats = {};
    users.forEach(u => stats[u.name] = 0);

    dates.forEach((weekData, weekIndex) => {
      if (!weekData) return;
      weekData.forEach((dayData, dayIndex) => {
        const daysToAdd = weekIndex * 7 + dayIndex;
        const date = new Date(START_DATE);
        date.setDate(date.getDate() + daysToAdd);

        if (date.getFullYear() === year) {
          users.forEach(user => {
            if (dayData[user.name] && dayData[user.name] != 0) {
              stats[user.name]++;
            }
          });
        }
      });
    });
    return Object.entries(stats).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  };

  const SummaryView = ({ year }) => {
    const data = getYearlyTotal(year);
    const maxCount = Math.max(...data.map(d => d.count)) || 1;

    return (
      <div className="summary-container" style={{ padding: '20px', textAlign: 'center' }}>
        <div className="pyro">
          <div className="before"></div>
          <div className="after"></div>
        </div>
        <h2>🏆 {year}년 운동 결산 🏆</h2>
        <div className="chart-container" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
          {data.map((item, idx) => (
            <div key={item.name} style={{ display: 'flex', alignItems: 'center', height: '30px' }}>
              <div style={{ width: '60px', textAlign: 'right', marginRight: '10px', fontWeight: 'bold' }}>{item.name}</div>
              <div style={{ flex: 1, backgroundColor: '#eee', borderRadius: '15px', overflow: 'hidden', height: '100%', position: 'relative' }}>
                <div style={{
                  width: `${(item.count / maxCount) * 100}%`,
                  backgroundColor: idx === 0 ? 'gold' : idx === 1 ? 'silver' : idx === 2 ? '#cd7f32' : '#4dabf7',
                  height: '100%',
                  transition: 'width 0.5s ease-in-out'
                }}></div>
                <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: '#000', fontSize: '12px' }}>
                  {item.count}일
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const clickPrevBtn = () => {
    if (isSummaryMode) {
      setIsSummaryMode(false);
      setWeekNum(YEAR_RANGES[selectedYear].endWeek);
      return;
    }

    const newWeek = weekNum - 1;
    if (newWeek < 0) return;

    // Check year boundary
    if (selectedYear === 2026 && newWeek < YEAR_RANGES[2026].startWeek) {
      setSelectedYear(2025);
      setIsSummaryMode(true); // Go to 2025 Summary
      return;
    }

    setWeekNum(newWeek);
  };

  const clickNextBtn = () => {
    if (isSummaryMode) {
      if (selectedYear === 2025) {
        setSelectedYear(2026);
        setIsSummaryMode(false);
        setWeekNum(YEAR_RANGES[2026].startWeek);
      }
      return;
    }

    // Check end of year
    if (weekNum >= YEAR_RANGES[selectedYear].endWeek) {
      if (selectedYear === 2025) {
        setIsSummaryMode(true);
        return;
      }
    }

    const newWeek = weekNum + 1;
    if (newWeek >= dates.length) return;

    setWeekNum(newWeek);
  };

  const chkHitTheGym = (event) => {
    const { date, user, value } = event.currentTarget.dataset;
    const tdElement = event.currentTarget; // 클릭된 td 요소

    if (user !== localStorage.getItem('loginUser')) {
      alert('남에꺼 건들지 마쇼!');
    } else if (
      date !==
      `${String(new Date().getMonth() + 1).padStart(2, '0')}.${String(
        new Date().getDate()
      ).padStart(2, '0')}`
    ) {
      alert('오늘 날짜가 아닙니다.');
    } else {
      const day = new Date().getDay() == 0 ? 6 : new Date().getDay() - 1;
      set(
        ref(
          database,
          `records/${weekNum}/${day}/${localStorage.getItem('loginUser')}`
        ),
        `${value == 0 ? 1 : 0}`
      )
        .then(() => {
          // 합산
          const nameIndex = {
            김순호: 0,
            김진무: 1,
            김후엽: 2,
            박재학: 3,
            송명철: 4,
            유일근: 5,
            정장훈: 6,
            최현우: 7,
          };
          const targetRef = ref(
            database,
            `total/${nameIndex[localStorage.getItem('loginUser')]
            }/sumPerMonth/${new Date().getMonth()}`
          ); // 업데이트하려는 경로

          runTransaction(targetRef, (currentValue) => {
            if (value == 0) {
              return currentValue + 1;
            } else if (value != 0 && currentValue != 0) {
              return currentValue - 1;
            }
          })
            .then(() => { })
            .catch((error) => {
              alert('업데이트 중 오류 발생:', error);
            });
        })
        .catch((error) => {
          alert('데이터 업데이트 중 오류 발생:', error);
        });

      // 애니메이션 효과 적용
      tdElement.classList.add('stamp-effect');

      // 애니메이션이 끝난 후 클래스 제거
      setTimeout(() => {
        tdElement.classList.remove('stamp-effect');
      }, 500); // 애니메이션 지속 시간과 동일한 500ms 후에 클래스를 제거
    }
  };

  const checkToday = (dateString) => {
    const todayFormatted = `${String(new Date().getMonth() + 1).padStart(
      2,
      '0'
    )}.${String(new Date().getDate()).padStart(2, '0')}`;
    const dateFormatted = dateString.split('(')[0];
    return todayFormatted === dateFormatted;
  };

  const getDayClassName = (data) => {
    if (data.includes('토')) {
      return 'sat';
    } else if (data.includes('일')) {
      return 'sun';
    }
    return ''; // '토'와 '일'을 포함하지 않으면 클래스명 없음
  };

  const isDayInSelectedYear = (dayIndex) => {
    const daysToAdd = weekNum * 7 + dayIndex;
    const date = new Date(START_DATE);
    date.setDate(date.getDate() + daysToAdd);
    return date.getFullYear() === selectedYear;
  };

  const calculateMonthlyData = (targetYear) => {
    const startDate = new Date(2024, 11, 30); // 2024-11-30
    const stats = {};

    users.forEach(u => {
      stats[u.name] = Array(12).fill(0);
    });

    dates.forEach((weekData, weekIndex) => {
      if (!weekData) return;
      weekData.forEach((dayData, dayIndex) => {
        // Calculate actual date
        const daysToAdd = weekIndex * 7 + dayIndex;
        const date = new Date(startDate);
        date.setDate(date.getDate() + daysToAdd);

        if (date.getFullYear() === targetYear) {
          const month = date.getMonth();
          users.forEach(user => {
            // Check if attended (value != 0)
            if (dayData[user.name] && dayData[user.name] != 0) {
              stats[user.name][month]++;
            }
          });
        }
      });
    });

    // Convert to array format expected by the UI
    // [{ name: '...', sumPerMonth: [0,0,...] }]
    const formattedData = Object.keys(stats).map(name => ({
      name,
      sumPerMonth: stats[name]
    }));

    setMonthlyData(formattedData);

    // Also re-calculate rank for currently selected month if modal is open
    if (showModal) {
      updateRankCnt(formattedData, selectedMonth);
    }
  };

  const openHistoryModal = () => {
    // Initial Calc for current selected year
    calculateMonthlyData(selectedYear);
    const date = new Date();
    // Use current month if opening for the first time or ensure fallback
    if (selectedMonth === null) {
      setSelectedMonth(date.getMonth());
    }
    setShowModal(true);
  };

  // When selectedYear changes, if modal is open, recalculate
  useEffect(() => {
    if (showModal) {
      calculateMonthlyData(selectedYear);
    }
  }, [selectedYear]);

  // When monthlyData changes, update rank if selectedMonth is set
  useEffect(() => {
    if (showModal && monthlyData.length > 0) {
      updateRankCnt(monthlyData, selectedMonth);
    }
  }, [monthlyData]);


  const closeHistoryModal = () => {
    setShowModal(false);
    // Don't reset selectedMonth to null, keep it remembering or ready for next open
    // If we want to reset every time, do it in open logic.
  };

  const updateRankCnt = (data, monthIndex) => {
    if (!data || data.length === 0) return;
    let arr = [];
    data.forEach((v) => arr.push(v.sumPerMonth[monthIndex]));
    for (let i = arr.length; i < 3; i++) {
      arr.push(0);
    }
    const topThree = [...new Set(arr)].sort((a, b) => b - a).slice(0, 3);
    while (topThree.length < 3) {
      topThree.push(0);
    }
    setRankCnt(topThree);
  };

  const fetchMonthlyData = (monthIndex) => {
    setSelectedMonth(monthIndex);
    updateRankCnt(monthlyData, monthIndex);
  };

  const getRelativeWeek = () => {
    if (!YEAR_RANGES[selectedYear]) return weekNum;
    return (weekNum - YEAR_RANGES[selectedYear].startWeek) + 1;
  };

  // ... (existing App component code)

  return (
    <div className="app-container">
      {/* App Bar */}
      {/* App Bar */}
      <header className="app-bar">
        <h1 className="app-title">30대 건강 빌드업!🤙</h1>

        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          {[2025, 2026].map(year => (
            <button
              key={year}
              onClick={() => handleYearClick(year)}
              style={{
                padding: '5px 10px',
                backgroundColor: selectedYear === year ? '#fff' : 'transparent',
                color: selectedYear === year ? '#000' : '#fff',
                border: '1px solid #fff',
                borderRadius: '15px',
                cursor: 'pointer'
              }}
            >
              {year}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      {isSummaryMode ? (
        <main className="content">
          <SummaryView year={selectedYear} />
        </main>
      ) : (
        users.length > 0 && dates[weekNum] ? (
          <>
            <main className="content">
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>
                        <span className="week-label">{getRelativeWeek()}</span>W
                      </th>
                      {users.map((v) => (
                        <th key={v.name}>{v.name.substr(1)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dates[weekNum].map((v, idx) => {
                      const isYearMatch = isDayInSelectedYear(idx);
                      if (!isYearMatch) {
                        return (
                          <tr key={v.data}>
                            <td className="empty-day" style={{ backgroundColor: '#f9f9f9', color: '#ccc' }}>
                              {v.data.substr(0, 5)}
                            </td>
                            {users.map(u => (
                              <td key={`${v.data}-${u.name}`} style={{ backgroundColor: '#f9f9f9' }}></td>
                            ))}
                          </tr>
                        );
                      }

                      return (
                        <tr key={v.data}>
                          <td className={getDayClassName(v.data)}>
                            {v.data.substr(0, 5)}
                            <br />
                            <span className={getDayClassName(v.data)}>
                              {v.data.substr(5)}
                            </span>
                          </td>
                          {users.map((user) => (
                            <td
                              className="chkTd"
                              key={`${v.data}-${user.name}`}
                              data-date={v.data.substr(0, 5)}
                              data-user={user.name}
                              data-value={v[user.name]}
                              onClick={chkHitTheGym}
                            >
                              {v[user.name] == 0 ? '❌' : '🏋️'}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </main>
          </>
        ) : (
          <div>Loading...</div>
        )
      )}

      {/* Footer Navigation */}
      <footer className="footer">
        <button className="action-button" onClick={clickPrevBtn}>
          이전
        </button>
        <button
          className="action-button history-button"
          onClick={openHistoryModal}
        >
          HISTORY
        </button>
        <button className="action-button" onClick={clickNextBtn}>
          다음
        </button>
      </footer>

      {/* History Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>운동 기록</h2>
            <div className="month-buttons">
              {[...Array(12)].map((_, idx) => (
                <button
                  key={idx}
                  className={`month-button ${selectedMonth === idx ? 'active' : ''
                    }`}
                  onClick={() => fetchMonthlyData(idx)}
                >
                  {idx < 9 ? '0' + (idx + 1) : idx + 1}월
                </button>
              ))}
            </div>
            {
              <div className="monthly-data">
                <ul>
                  {monthlyData.map((user) => (
                    <li
                      className={`${localStorage.getItem('loginUser') === user.name
                        ? 'monthly-data-mine'
                        : 'monthly-data'
                        }
                        ${user.sumPerMonth[selectedMonth] != 0 &&
                          user.sumPerMonth[selectedMonth] == rankCnt[0]
                          ? 'gold'
                          : ''
                        }
                        ${user.sumPerMonth[selectedMonth] != 0 &&
                          user.sumPerMonth[selectedMonth] == rankCnt[1]
                          ? 'silver'
                          : ''
                        }
                        ${user.sumPerMonth[selectedMonth] != 0 &&
                          user.sumPerMonth[selectedMonth] == rankCnt[2]
                          ? 'bronze'
                          : ''
                        }
                      `}
                      key={user.name}
                    >
                      {user.name}: {user.sumPerMonth[selectedMonth]}일
                    </li>
                  ))}
                </ul>
              </div>
            }

            <button className="modal-close-button" onClick={closeHistoryModal}>
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
