// Put screenshots in public/images and set screenshot to '/images/your-file.png'.
// Set websiteUrl to the deployed app's full https:// address to show "Visit app".
// Add the project objective and a techStack array (for example, ['React', 'Node.js']).
export const projects = [
  
{
    id: 'poverty_prediction',
    title: 'PPS-PH - Poverty Prediction System',
    description: 'A web-based machine learning system designed to analyze and predict poverty incidence in the National Capital Region (NCR), Philippines, using historical socioeconomic indicators. The system integrates ARIMA forecasting with machine learning algorithms, including XGBoost, Random Forest, and Ridge Regression, to analyze historical patterns, forecast socioeconomic trends, and generate poverty predictions. It features an interactive dashboard for data visualization, model evaluation, trend analysis, and report generation, providing data-driven insights to support poverty assessment and informed decision-making.',
    objective: 'To develop a machine learning-based information system that analyzes historical socioeconomic indicators and forecasts poverty incidence in the National Capital Region (NCR), Philippines, through time-series forecasting and predictive modeling, providing accessible visualizations and analytical insights for data-driven decision-making.',
    techStack: [
        'React',
        'JavaScript',
        'Vite',
        'Tailwind CSS',
        'Python',
        'Express.js',
        'Flask',
        'ARIMA',
        'XGBoost',
        'Random Forest',
        'Ridge Regression'
    ],
    screenshot: '/images/poverty_prediction.png',
    screenshotAlt: 'Poverty Prediction System dashboard',
    websiteUrl: ''
},

  
{
    id: 'orbit',
    title: 'ORBIT – Personal Productivity Workspace',
    description: 'A centralized digital workspace designed to help users organize and manage their daily activities in one platform. ORBIT integrates essential productivity tools, including task management, calendar scheduling, note-taking, habit tracking, goal setting, and reports and analytics. It provides a unified dashboard where users can manage their responsibilities, build consistent habits, track personal goals, and monitor their productivity without switching between multiple applications. The system also includes administrative features for managing user accounts.',
    objective: 'To develop a centralized and user-friendly productivity platform that simplifies daily activity management by integrating task organization, scheduling, note-taking, habit tracking, goal monitoring, and productivity analytics into a single workspace.',
    techStack: [
        'React',
        'JavaScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MySQL',
        'Axios',
        'JWT',
        'Bcrypt',
        'Docker',
        'Git',
        'GitHub'
    ],
    screenshot: 'images/orbit.png',
    screenshotAlt: 'ORBIT – Personal Productivity Workspace dashboard',
    websiteUrl: ''
},

{
    id: 'pos_inventory',
    title: 'POS & Inventory Management System',
    description: 'A desktop-based Point of Sale (POS) and Inventory Management System developed for a client to streamline sales transactions and inventory operations. The system provides essential features, including product and category management, stock monitoring, sales processing, transaction records, and user role management for administrators and cashiers. It also integrates with a thermal receipt printer to generate and print transaction receipts, providing a faster and more efficient checkout process. The platform is designed for local network deployment, allowing multiple users to access the system within the same environment.',
    objective: 'To develop a reliable and user-friendly POS and Inventory Management System that streamlines sales transactions, simplifies inventory monitoring, improves stock management, and automates receipt generation through thermal printer integration.',
    techStack: [
        'React',
        'JavaScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MySQL',
        'Axios',
        'REST API',
        'Docker',
        'Thermal Printer Integration',
        'Git',
        'GitHub'
    ],
    screenshot: 'images/pos_inventory.png',
    screenshotAlt: 'POS and Inventory Management System dashboard',
    websiteUrl: ''
}

]


