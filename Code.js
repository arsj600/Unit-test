


function solution(D) {
  
    const dayMap = {
        'Sun': 0,
        'Mon': 0,
        'Tue': 0,
        'Wed': 0,
        'Thu': 0,
        'Fri': 0,
        'Sat': 0
    };
    
  
    const dayCount = {
        'Sun': 0,
        'Mon': 0,
        'Tue': 0,
        'Wed': 0,
        'Thu': 0,
        'Fri': 0,
        'Sat': 0
    };
    
   
    for (const dateStr in D) {
        if (D.hasOwnProperty(dateStr)) {
            const date = new Date(dateStr);
            const dayOfWeek = date.getDay(); // 0 (Sun) to 6 (Sat)
            const dayName = getDayName(dayOfWeek);
            dayMap[dayName] += D[dateStr];
            dayCount[dayName]++;}
    }
    
    
    const daysOrder = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
for (let i = 0; i < daysOrder.length; i++) {
        const day = daysOrder[i];
        if (dayCount[day] === 0) {
          
            let prevDay = null;
            let nextDay = null;
            
          
  for (let j = i - 1; j >= 0; j--) {
                if (dayCount[daysOrder[j]] > 0) {
                    prevDay = daysOrder[j];
                break;
                }
            }
            
         
     for (let j = i + 1; j < daysOrder.length; j++) {
                if (dayCount[daysOrder[j]] > 0) {
                    nextDay = daysOrder[j];
                    break; }
            }
            
           
          if (prevDay && nextDay) {
                dayMap[day] = Math.round((dayMap[prevDay] + dayMap[nextDay]) / 2);
                dayCount[day] = 1;}
  
        }
    }
    
    
 const result = {};
for (const day in dayMap) {
        if (dayCount[day] > 0) {
            result[day] = dayMap[day];
        }
    }
    
    return result;
}

function getDayName(dayIndex) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[dayIndex];
}