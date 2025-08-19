   // DOM Elements
        const contentArea = document.getElementById('content-area');
        const stopwatchLink = document.getElementById('stopwatch-link');
        const aboutLink = document.getElementById('about-link');
        
        // Timer variables
        let msec = 0, sec = 0, min = 0, hr = 0;
        let timerId = null;
        let isRunning = false;
        
        // Pages Content as HTML strings
        const stopwatchPage = `
            <div class="stopwatch-container">
                <h1 style="margin-bottom: 2rem; font-weight: 500;">Dynamic Stopwatch</h1>
                <div class="timerDisplay">
                    <div class="time-part">
                        <span class="time-value" id="hours-display">00</span>
                        <span class="time-label">Hours</span>
                    </div>
                    <span class="separator">:</span>
                    <div class="time-part">
                        <span class="time-value" id="minutes-display">00</span>
                        <span class="time-label">Minutes</span>
                    </div>
                    <span class="separator">:</span>
                    <div class="time-part">
                        <span class="time-value" id="seconds-display">00</span>
                        <span class="time-label">Seconds</span>
                    </div>
                    <span class="separator">:</span>
                    <div class="time-part">
                        <span class="time-value" id="milliseconds-display">00</span>
                        <span class="time-label">Milli</span>
                    </div>
                </div>

                <div class="buttons">
                    <button class="btn stop-btn" id="stop-btn">Stop</button>
                    <button class="btn start-btn" id="start-btn">Start</button>
                    <button class="btn reset-btn" id="reset-btn">Reset</button>
                </div>
            </div>
        `;
        
        const aboutPage = `
            <div class="about-page">
                <h1>About This Project</h1>
                <p>
                    This is a modern, single-page stopwatch application built with pure HTML, CSS, and JavaScript. It is designed to be fully responsive, ensuring a great user experience on any device.
                </p>
                <p>
                    This project demonstrates key front-end development concepts, including:
                    <ul>
                        <li>**Single-Page Application (SPA) Architecture:** All content is loaded in a single page and updated dynamically using JavaScript, avoiding full page reloads.</li>
                        <li>**DOM Manipulation:** Elements are created and updated in real-time to reflect the stopwatch's state.</li>
                        <li>**Responsive Web Design:** The layout and styling adapt to different screen sizes using CSS media queries.</li>
                        <li>**Timing Functions:** The core functionality relies on <code>setInterval</code> to accurately track and display time.</li>
                    </ul>
                </p>
            </div>
        `;

        // Function to render a page
        function renderPage(page) {
            contentArea.innerHTML = ''; // Clear previous content
            contentArea.innerHTML = page;
            
            // Re-initialize event listeners if we are on the stopwatch page
            if (page === stopwatchPage) {
                initStopwatch();
            }
        }
        
        // Function to initialize stopwatch functionality
        function initStopwatch() {
            const hoursDisplay = document.getElementById('hours-display');
            const minutesDisplay = document.getElementById('minutes-display');
            const secondsDisplay = document.getElementById('seconds-display');
            const millisecondsDisplay = document.getElementById('milliseconds-display');
            
            const startBtn = document.getElementById('start-btn');
            const stopBtn = document.getElementById('stop-btn');
            const resetBtn = document.getElementById('reset-btn');
            
            // Add event listeners to the buttons
            startBtn.addEventListener('click', () => {
                if (!isRunning) {
                    timerId = setInterval(startTimer, 10);
                    isRunning = true;
                }
            });
            
            stopBtn.addEventListener('click', () => {
                clearInterval(timerId);
                isRunning = false;
            });
            
            resetBtn.addEventListener('click', () => {
                clearInterval(timerId);
                isRunning = false;
                msec = sec = min = hr = 0;
                hoursDisplay.textContent = '00';
                minutesDisplay.textContent = '00';
                secondsDisplay.textContent = '00';
                millisecondsDisplay.textContent = '00';
            });
            
            // The main timer function
            function startTimer() {
                msec++;
                if (msec >= 100) {
                    msec = 0;
                    sec++;
                }
                if (sec >= 60) {
                    sec = 0;
                    min++;
                }
                if (min >= 60) {
                    min = 0;
                    hr++;
                }
                
                // Format the numbers with leading zeros
                const hrString = hr < 10 ? `0${hr}` : hr;
                const minString = min < 10 ? `0${min}` : min;
                const secString = sec < 10 ? `0${sec}` : sec;
                const msecString = msec < 10 ? `0${msec}` : msec;
                
                // Update the display
                hoursDisplay.textContent = hrString;
                minutesDisplay.textContent = minString;
                secondsDisplay.textContent = secString;
                millisecondsDisplay.textContent = msecString;
            }
        }
        
        // Initial page load and navigation listeners
        document.addEventListener('DOMContentLoaded', () => {
            renderPage(stopwatchPage);
            
            // Add click listeners to the navigation links
            stopwatchLink.addEventListener('click', (e) => {
                e.preventDefault();
                stopwatchLink.classList.add('active');
                aboutLink.classList.remove('active');
                renderPage(stopwatchPage);
            });
            
            aboutLink.addEventListener('click', (e) => {
                e.preventDefault();
                aboutLink.classList.add('active');
                stopwatchLink.classList.remove('active');
                renderPage(aboutPage);
            });
        });





// let hoursDisplay = document.getElementById('hours-display');
// let minutesDisplay = document.getElementById('minutes-display');
// let secondsDisplay = document.getElementById('seconds-display');
// let millisecondsDisplay = document.getElementById('milliseconds-display');

// let startBtn = document.querySelector('#startbtn');
// let stopBtn = document.querySelector('#stopbtn');
// let resetBtn = document.querySelector('#resetbtn');

// let msec = 0;
// let sec = 0;
// let min = 0;
// let hr = 0; // New variable for hours

// let timerId = null;

// startBtn.addEventListener('click', () => {
//   clearInterval(timerId); // Clear any existing timer first
//   timerId = setInterval(startTimer, 10);
// });

// stopBtn.addEventListener('click', () => {
//    clearInterval(timerId);
// });

// resetBtn.addEventListener("click", function(){
//   clearInterval(timerId);
//   msec = 0;
//   sec = 0;
//   min = 0;
//   hr = 0; // Reset hours
//   hoursDisplay.textContent = '00';
//   minutesDisplay.textContent = '00';
//   secondsDisplay.textContent = '00';
//   millisecondsDisplay.textContent = '00';
// });


// function startTimer() {
//   msec++;
//   if (msec >= 100) {
//     msec = 0;
//     sec++;
//   }
//   if (sec >= 60) {
//     sec = 0;
//     min++;
//   }
//   if (min >= 60) {
//     min = 0;
//     hr++;
//   }

//   // Logic for leading zeros
//   let hrString = hr < 10 ? `0${hr}` : hr;
//   let minString = min < 10 ? `0${min}` : min;
//   let secString = sec < 10 ? `0${sec}` : sec;
//   let msecString = msec < 10 ? `0${msec}` : msec;

//   // Update the display for each element
//   hoursDisplay.textContent = hrString;
//   minutesDisplay.textContent = minString;
//   secondsDisplay.textContent = secString;
//   millisecondsDisplay.textContent = msecString;
// }
