@import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;700&display=swap');

:root {
    --primary-color: #4a90e2;
    --secondary-color: #f5f7fa;
    --text-color: #333;
    --border-color: #e0e0e0;
    --success-color: #28a745;
    --danger-color: #dc3545;
    --card-bg: #ffffff;
}

body {
    font-family: 'Sarabun', sans-serif;
    background-color: var(--secondary-color);
    color: var(--text-color);
    margin: 0;
    padding: 20px;
}

/* ===== สไตล์หน้าล็อกอิน (เพิ่มใหม่) ===== */
#login-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    backdrop-filter: blur(5px);
}

.login-box {
    background: white;
    padding: 40px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    text-align: center;
    width: 300px;
}

.login-box h2 {
    margin-top: 0;
    color: var(--primary-color);
}

#password-input {
    width: 100%;
    padding: 12px;
    margin: 15px 0;
    border: 1px solid var(--border-color);
    border-radius: 5px;
    font-size: 1.2em;
    box-sizing: border-box;
    text-align: center;
}

#login-button {
    width: 100%;
    padding: 12px;
    background-color: var(--primary-color);
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1.1em;
    font-family: 'Sarabun', sans-serif;
}

#error-message {
    color: var(--danger-color);
    margin-top: 15px;
    min-height: 1.2em;
}

/* ซ่อนเนื้อหาแอปตอนเริ่มต้น */
#app-container {
    display: none;
}


/* ===== สไตล์เดิม (ไม่มีการเปลี่ยนแปลง) ===== */
.container {
    max-width: 1400px;
    margin: 0 auto;
}

header {
    text-align: center;
    margin-bottom: 20px;
}

header h1 {
    color: var(--primary-color);
}

.branch-tabs {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-bottom: 20px;
}

.tab-button {
    padding: 10px 20px;
    font-size: 1.1em;
    font-family: 'Sarabun', sans-serif;
    border: 1px solid var(--primary-color);
    background-color: white;
    color: var(--primary-color);
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
}

.tab-button:hover {
    background-color: #eef5ff;
}

.tab-button.active {
    background-color: var(--primary-color);
    color: white;
    font-weight: bold;
}


.content-wrapper {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}

.forms-section {
    flex: 1;
    min-width: 320px;
}

.summary-section {
    flex: 2;
    min-width: 400px;
}

.card {
    background-color: var(--card-bg);
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    margin-bottom: 20px;
}

.card h2 {
    margin-top: 0;
    border-bottom: 2px solid var(--border-color);
    padding-bottom: 10px;
    margin-bottom: 20px;
    color: var(--primary-color);
}

.form-group {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.form-group label {
    font-weight: bold;
}

.input-field {
    width: 120px;
    padding: 8px;
    border: 1px solid var(--border-color);
    border-radius: 4px;
    text-align: right;
    font-size: 1em;
}

.summary-item {
    display: flex;
    justify-content: space-between;
    font-size: 1.1em;
    padding: 10px 0;
}

.summary-item.total {
    font-size: 1.4em;
    font-weight: bold;
}

#summary-profit.profit {
    color: var(--success-color);
}

#summary-profit.loss {
    color: var(--danger-color);
}

hr {
    border: none;
    border-top: 1px solid var(--border-color);
    margin: 15px 0;
}

#reset-button {
    width: 100%;
    padding: 10px;
    margin-top: 15px;
    background-color: var(--danger-color);
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1em;
}

#reset-button:hover {
    opacity: 0.9;
}

.chart-card {
    padding: 20px;
}