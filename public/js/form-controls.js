// ============================================
// FORM FUNCTIONALITY - VANILLA JS
// ============================================

// Quote/Call Form Toggle & Calendar
document.addEventListener('DOMContentLoaded', function() {
    // Get the buttons and divs
    const quoteBtn = document.querySelector('.quote');
    const callBtn = document.querySelector('.call');
    const quoteDiv = document.querySelector('.request-quote');
    const callDiv = document.querySelector('.book-call');
    
    if (quoteBtn && callBtn && quoteDiv && callDiv) {
        // Initially show quote form, hide calendar, and set quote button as active
        quoteDiv.style.display = 'block';
        callDiv.style.display = 'none';
        quoteBtn.classList.add('active');
        callBtn.classList.remove('active');
        
        // Add click event to quote button
        quoteBtn.addEventListener('click', function() {
            quoteDiv.style.display = 'block';
            callDiv.style.display = 'none';
            
            // Set active class
            quoteBtn.classList.add('active');
            callBtn.classList.remove('active');
        });
        
        // Add click event to call button
        callBtn.addEventListener('click', function() {
            quoteDiv.style.display = 'none';
            callDiv.style.display = 'block';
            
            // Set active class
            callBtn.classList.add('active');
            quoteBtn.classList.remove('active');
        });
    }
    
    // Calendar functionality
    const monthYearElement = document.querySelector('.month-year');
    const daysElement = document.querySelector('.calendar-days');
    const prevMonthBtn = document.querySelector('.prev-month');
    const nextMonthBtn = document.querySelector('.next-month');
    
    if (monthYearElement && daysElement && prevMonthBtn && nextMonthBtn) {
        let currentDate = new Date();
        
        function renderCalendar() {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            
            monthYearElement.textContent = new Intl.DateTimeFormat('en-US', {
                month: 'long',
                year: 'numeric'
            }).format(currentDate);
            
            daysElement.innerHTML = '';
            
            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const daysInPrevMonth = new Date(year, month, 0).getDate();
            
            const today = new Date();
            const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
            
            let dayCount = 1;
            let nextMonthDayCount = 1;
            
            for (let i = 0; i < 42; i++) {
                const dayElement = document.createElement('div');
                dayElement.classList.add('day');
                
                let offset = 0; // month offset: -1 prev month, 0 current, 1 next month
                let dayNumber = 1;

                if (i < firstDay) {
                    // previous month
                    offset = -1;
                    dayNumber = daysInPrevMonth - firstDay + i + 1;
                    dayElement.textContent = dayNumber;
                    dayElement.classList.add('other-month');
                } else if (dayCount <= daysInMonth) {
                    // current month
                    offset = 0;
                    dayNumber = dayCount;

                    dayElement.textContent = dayNumber;
                    
                    if (isCurrentMonth && dayNumber === today.getDate()) {
                        dayElement.classList.add('today');
                    }
                    
                    dayCount++;
                } else {
                    // next month
                    offset = 1;
                    dayNumber = nextMonthDayCount;
                    dayElement.textContent = dayNumber;
                    dayElement.classList.add('other-month');
                    nextMonthDayCount++;
                }

                // compute ISO date for this day (YYYY-MM-DD) and store as data attribute
                const elementDate = new Date(year, month + offset, dayNumber);
                const isoDate = elementDate.toISOString().slice(0,10);
                dayElement.dataset.date = isoDate;

                dayElement.addEventListener('click', function() {
                    document.querySelectorAll('.day').forEach(day => {
                        day.classList.remove('selected');
                    });
                    this.classList.add('selected');

                    // If there is a hidden input for the selected date, set its value (so the form posts it)
                    const hiddenInput = document.getElementById('selected_date');
                    if (hiddenInput) {
                        hiddenInput.value = this.dataset.date || '';
                    }
                });
                
                daysElement.appendChild(dayElement);
            }

            // If a date was previously selected (stored in hidden input), restore the visual selection
            const hiddenInput = document.getElementById('selected_date');
            if (hiddenInput && hiddenInput.value) {
                const previouslySelected = daysElement.querySelector('[data-date="' + hiddenInput.value + '"]');
                if (previouslySelected) {
                    // remove any other selected markers then set this one
                    document.querySelectorAll('.day').forEach(day => day.classList.remove('selected'));
                    previouslySelected.classList.add('selected');
                }
            }
        }
        
        prevMonthBtn.addEventListener('click', function() {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        });
        
        nextMonthBtn.addEventListener('click', function() {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        });
        
        renderCalendar();
    }

    // Form validation: ensure at least one service checkbox is selected before submitting
    const quoteForm = document.querySelector('.request-quote form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            const checked = quoteForm.querySelectorAll('input[name="services[]"]:checked');
            if (!checked || checked.length === 0) {
                e.preventDefault();
                // show a simple inline message or alert
                // try to show a visible validation message near the checkboxes
                let validation = quoteForm.querySelector('.services-validation');
                if (!validation) {
                    validation = document.createElement('div');
                    validation.className = 'services-validation';
                    validation.style.color = '#d9534f';
                    validation.style.marginTop = '8px';
                    validation.style.fontWeight = '600';
                    validation.textContent = 'Please select at least one service.';
                    const needHelpSec = quoteForm.querySelector('.need-help-sec');
                    if (needHelpSec) needHelpSec.appendChild(validation);
                }
                // focus first checkbox
                const firstCheckbox = quoteForm.querySelector('input[name="services[]"]');
                if (firstCheckbox) firstCheckbox.focus();
                return false;
            }
        });
    }
});

// Rating Selection
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.rating-option').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('input[name="rating"]').forEach(radio => {
                radio.checked = false;
            });
            
            const radioBtn = this.querySelector('input[type="radio"]');
            if (radioBtn) {
                radioBtn.checked = true;
            }
        });
    });
});