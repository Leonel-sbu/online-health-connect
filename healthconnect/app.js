// HealthConnect App functionality
document.addEventListener('DOMContentLoaded', () => {
    // Navigation functionality
    const navItems = document.querySelectorAll('.nav-item');
    const pageContents = document.querySelectorAll('.page-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Show corresponding page content
            pageContents.forEach(content => content.classList.add('hidden'));
            document.getElementById(`${page}-page`).classList.remove('hidden');
        });
    });

    // Appointment tabs functionality
    const appointmentTabs = document.querySelectorAll('.appointment-tab');
    const appointmentContents = document.querySelectorAll('.appointment-tab-content');
    
    appointmentTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            
            // Update active tab
            appointmentTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding content
            appointmentContents.forEach(content => content.classList.remove('active'));
            document.getElementById(`${tabName}-content`).classList.add('active');
        });
    });

    // Doctor search functionality
    const specialtySelect = document.getElementById('specialty-select');
    const clinicSelect = document.getElementById('clinic-select');
    
    if (specialtySelect && clinicSelect) {
        specialtySelect.addEventListener('change', filterDoctors);
        clinicSelect.addEventListener('change', filterDoctors);
    }
    
    function filterDoctors() {
        // In a real app, this would filter doctor results
        console.log('Filtering doctors by:', {
            specialty: specialtySelect.value,
            clinic: clinicSelect.value
        });
    }

    // Book appointment buttons
    const bookButtons = document.querySelectorAll('.book-btn');
    bookButtons.forEach(button => {
        button.addEventListener('click', () => {
            // In a real app, this would open a booking modal
            alert('Booking functionality would open here');
        });
    });

    // Symptom checker button
    const symptomCheckerBtn = document.getElementById('symptom-checker-btn');
    if (symptomCheckerBtn) {
        symptomCheckerBtn.addEventListener('click', () => {
            alert('AI Symptom Checker would open here');
        });
    }

    // Find doctors button
    const findDoctorsBtn = document.getElementById('find-doctors-btn');
    if (findDoctorsBtn) {
        findDoctorsBtn.addEventListener('click', () => {
            // Navigate to doctors page
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector('.nav-item[data-page="doctors"]').classList.add('active');
            
            pageContents.forEach(content => content.classList.add('hidden'));
            document.getElementById('doctors-page').classList.remove('hidden');
        });
    }

    // Conversation selection
    const conversations = document.querySelectorAll('.conversation');
    conversations.forEach(conversation => {
        conversation.addEventListener('click', () => {
            conversations.forEach(c => c.classList.remove('active'));
            conversation.classList.add('active');
            
            // In a real app, this would load the conversation
            console.log('Selected conversation with:', conversation.querySelector('.conversation-name').textContent);
        });
    });
});