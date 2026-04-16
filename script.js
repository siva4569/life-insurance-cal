// Premium Data Structure
// Replace with actual premium tables provided
const premiumData = {
    male: {
        "50L": {
            "regular": {
                18: 5000, 19: 5200, 20: 5400, 21: 5600, 22: 5800, 23: 6000, 24: 6200, 25: 6400,
                26: 6600, 27: 6800, 28: 7000, 29: 7200, 30: 7400, 31: 7600, 32: 7800, 33: 8000,
                34: 8200, 35: 8400, 36: 8600, 37: 8800, 38: 9000, 39: 9200, 40: 9400, 41: 9600,
                42: 9800, 43: 10000, 44: 10200, 45: 10400, 46: 10600, 47: 10800, 48: 11000,
                49: 11200, 50: 11400, 51: 11600, 52: 11800, 53: 12000, 54: 12200, 55: 12400,
                56: 12600, 57: 12800, 58: 13000, 59: 13200, 60: 13400
            },
            "10pay": {
                18: 8000, 19: 8300, 20: 8600, 21: 8900, 22: 9200, 23: 9500, 24: 9800, 25: 10100,
                26: 10400, 27: 10700, 28: 11000, 29: 11300, 30: 11600, 31: 11900, 32: 12200, 33: 12500,
                34: 12800, 35: 13100, 36: 13400, 37: 13700, 38: 14000, 39: 14300, 40: 14600, 41: 14900,
                42: 15200, 43: 15500, 44: 15800, 45: 16100, 46: 16400, 47: 16700, 48: 17000,
                49: 17300, 50: 17600, 51: 17900, 52: 18200, 53: 18500, 54: 18800, 55: 19100,
                56: 19400, 57: 19700, 58: 20000, 59: 20300, 60: 20600
            },
            "till60": {
                18: 6500, 19: 6750, 20: 7000, 21: 7250, 22: 7500, 23: 7750, 24: 8000, 25: 8250,
                26: 8500, 27: 8750, 28: 9000, 29: 9250, 30: 9500, 31: 9750, 32: 10000, 33: 10250,
                34: 10500, 35: 10750, 36: 11000, 37: 11250, 38: 11500, 39: 11750, 40: 12000, 41: 12250,
                42: 12500, 43: 12750, 44: 13000, 45: 13250, 46: 13500, 47: 13750, 48: 14000,
                49: 14250, 50: 14500, 51: 14750, 52: 15000, 53: 15250, 54: 15500, 55: 15750,
                56: 16000, 57: 16250, 58: 16500, 59: 16750, 60: 17000
            }
        },
        "1Cr": {
            "regular": {
                18: 9000, 19: 9300, 20: 9600, 21: 9900, 22: 10200, 23: 10500, 24: 10800, 25: 11100,
                26: 11400, 27: 11700, 28: 12000, 29: 12300, 30: 12600, 31: 12900, 32: 13200, 33: 13500,
                34: 13800, 35: 14100, 36: 14400, 37: 14700, 38: 15000, 39: 15300, 40: 15600, 41: 15900,
                42: 16200, 43: 16500, 44: 16800, 45: 17100, 46: 17400, 47: 17700, 48: 18000,
                49: 18300, 50: 18600, 51: 18900, 52: 19200, 53: 19500, 54: 19800, 55: 20100,
                56: 20400, 57: 20700, 58: 21000, 59: 21300, 60: 21600
            },
            "10pay": {
                18: 14500, 19: 14950, 20: 15400, 21: 15850, 22: 16300, 23: 16750, 24: 17200, 25: 17650,
                26: 18100, 27: 18550, 28: 19000, 29: 19450, 30: 19900, 31: 20350, 32: 20800, 33: 21250,
                34: 21700, 35: 22150, 36: 22600, 37: 23050, 38: 23500, 39: 23950, 40: 24400, 41: 24850,
                42: 25300, 43: 25750, 44: 26200, 45: 26650, 46: 27100, 47: 27550, 48: 28000,
                49: 28450, 50: 28900, 51: 29350, 52: 29800, 53: 30250, 54: 30700, 55: 31150,
                56: 31600, 57: 32050, 58: 32500, 59: 32950, 60: 33400
            },
            "till60": {
                18: 11500, 19: 11875, 20: 12250, 21: 12625, 22: 13000, 23: 13375, 24: 13750, 25: 14125,
                26: 14500, 27: 14875, 28: 15250, 29: 15625, 30: 16000, 31: 16375, 32: 16750, 33: 17125,
                34: 17500, 35: 17875, 36: 18250, 37: 18625, 38: 19000, 39: 19375, 40: 19750, 41: 20125,
                42: 20500, 43: 20875, 44: 21250, 45: 21625, 46: 22000, 47: 22375, 48: 22750,
                49: 23125, 50: 23500, 51: 23875, 52: 24250, 53: 24625, 54: 25000, 55: 25375,
                56: 25750, 57: 26125, 58: 26500, 59: 26875, 60: 27250
            }
        }
    },
    female: {
        "50L": {
            "regular": {
                18: 4500, 19: 4700, 20: 4900, 21: 5100, 22: 5300, 23: 5500, 24: 5700, 25: 5900,
                26: 6100, 27: 6300, 28: 6500, 29: 6700, 30: 6900, 31: 7100, 32: 7300, 33: 7500,
                34: 7700, 35: 7900, 36: 8100, 37: 8300, 38: 8500, 39: 8700, 40: 8900, 41: 9100,
                42: 9300, 43: 9500, 44: 9700, 45: 9900, 46: 10100, 47: 10300, 48: 10500,
                49: 10700, 50: 10900, 51: 11100, 52: 11300, 53: 11500, 54: 11700, 55: 11900,
                56: 12100, 57: 12300, 58: 12500, 59: 12700, 60: 12900
            },
            "10pay": {
                18: 7200, 19: 7500, 20: 7800, 21: 8100, 22: 8400, 23: 8700, 24: 9000, 25: 9300,
                26: 9600, 27: 9900, 28: 10200, 29: 10500, 30: 10800, 31: 11100, 32: 11400, 33: 11700,
                34: 12000, 35: 12300, 36: 12600, 37: 12900, 38: 13200, 39: 13500, 40: 13800, 41: 14100,
                42: 14400, 43: 14700, 44: 15000, 45: 15300, 46: 15600, 47: 15900, 48: 16200,
                49: 16500, 50: 16800, 51: 17100, 52: 17400, 53: 17700, 54: 18000, 55: 18300,
                56: 18600, 57: 18900, 58: 19200, 59: 19500, 60: 19800
            },
            "till60": {
                18: 5800, 19: 6020, 20: 6240, 21: 6460, 22: 6680, 23: 6900, 24: 7120, 25: 7340,
                26: 7560, 27: 7780, 28: 8000, 29: 8220, 30: 8440, 31: 8660, 32: 8880, 33: 9100,
                34: 9320, 35: 9540, 36: 9760, 37: 9980, 38: 10200, 39: 10420, 40: 10640, 41: 10860,
                42: 11080, 43: 11300, 44: 11520, 45: 11740, 46: 11960, 47: 12180, 48: 12400,
                49: 12620, 50: 12840, 51: 13060, 52: 13280, 53: 13500, 54: 13720, 55: 13940,
                56: 14160, 57: 14380, 58: 14600, 59: 14820, 60: 15040
            }
        },
        "1Cr": {
            "regular": {
                18: 8000, 19: 8300, 20: 8600, 21: 8900, 22: 9200, 23: 9500, 24: 9800, 25: 10100,
                26: 10400, 27: 10700, 28: 11000, 29: 11300, 30: 11600, 31: 11900, 32: 12200, 33: 12500,
                34: 12800, 35: 13100, 36: 13400, 37: 13700, 38: 14000, 39: 14300, 40: 14600, 41: 14900,
                42: 15200, 43: 15500, 44: 15800, 45: 16100, 46: 16400, 47: 16700, 48: 17000,
                49: 17300, 50: 17600, 51: 17900, 52: 18200, 53: 18500, 54: 18800, 55: 19100,
                56: 19400, 57: 19700, 58: 20000, 59: 20300, 60: 20600
            },
            "10pay": {
                18: 13000, 19: 13450, 20: 13900, 21: 14350, 22: 14800, 23: 15250, 24: 15700, 25: 16150,
                26: 16600, 27: 17050, 28: 17500, 29: 17950, 30: 18400, 31: 18850, 32: 19300, 33: 19750,
                34: 20200, 35: 20650, 36: 21100, 37: 21550, 38: 22000, 39: 22450, 40: 22900, 41: 23350,
                42: 23800, 43: 24250, 44: 24700, 45: 25150, 46: 25600, 47: 26050, 48: 26500,
                49: 26950, 50: 27400, 51: 27850, 52: 28300, 53: 28750, 54: 29200, 55: 29650,
                56: 30100, 57: 30550, 58: 31000, 59: 31450, 60: 31900
            },
            "till60": {
                18: 10500, 19: 10850, 20: 11200, 21: 11550, 22: 11900, 23: 12250, 24: 12600, 25: 12950,
                26: 13300, 27: 13650, 28: 14000, 29: 14350, 30: 14700, 31: 15050, 32: 15400, 33: 15750,
                34: 16100, 35: 16450, 36: 16800, 37: 17150, 38: 17500, 39: 17850, 40: 18200, 41: 18550,
                42: 18900, 43: 19250, 44: 19600, 45: 19950, 46: 20300, 47: 20650, 48: 21000,
                49: 21350, 50: 21700, 51: 22050, 52: 22400, 53: 22750, 54: 23100, 55: 23450,
                56: 23800, 57: 24150, 58: 24500, 59: 24850, 60: 25200
            }
        }
    }
};

// DOM Elements
const form = document.getElementById('premiumForm');
const dobInput = document.getElementById('dob');
const ageInput = document.getElementById('age');
const nameInput = document.getElementById('name');
const genderInput = document.querySelectorAll('input[name="gender"]');
const coverageInput = document.getElementById('coverage');
const planTypeInput = document.getElementById('planType');
const policyTermInput = document.getElementById('policyTerm');
const resultSection = document.getElementById('resultSection');
const quotationCard = document.getElementById('quotationCard');

// Error elements
const errorElements = {
    name: document.getElementById('nameError'),
    gender: document.getElementById('genderError'),
    dob: document.getElementById('dobError'),
    coverage: document.getElementById('coverageError'),
    planType: document.getElementById('planTypeError'),
    policyTerm: document.getElementById('policyTermError')
};

// ============================================
// Calculate Age from Date of Birth
// ============================================
function calculateAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

// ============================================
// Update Age Field on DOB Change
// ============================================
dobInput.addEventListener('change', function () {
    if (this.value) {
        const age = calculateAge(this.value);
        ageInput.value = age;
        clearError('dob');
    }
});

// ============================================
// Format Currency in Indian Format
// ============================================
function formatIndianCurrency(amount) {
    const formatter = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    return formatter.format(amount);
}

// ============================================
// Clear Error Messages
// ============================================
function clearError(fieldName) {
    if (errorElements[fieldName]) {
        errorElements[fieldName].textContent = '';
    }
}

function clearAllErrors() {
    Object.values(errorElements).forEach(el => {
        el.textContent = '';
    });
}

// ============================================
// Validation
// ============================================
function validateForm() {
    clearAllErrors();
    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
        errorElements.name.textContent = 'Please enter your name';
        isValid = false;
    }

    // Validate Gender
    const selectedGender = Array.from(genderInput).find(radio => radio.checked);
    if (!selectedGender) {
        errorElements.gender.textContent = 'Please select your gender';
        isValid = false;
    }

    // Validate DOB
    if (!dobInput.value) {
        errorElements.dob.textContent = 'Please select your date of birth';
        isValid = false;
    } else {
        const age = calculateAge(dobInput.value);
        if (age < 18 || age > 60) {
            errorElements.dob.textContent = 'Age must be between 18 and 60 years';
            isValid = false;
        }
    }

    // Validate Coverage
    if (!coverageInput.value) {
        errorElements.coverage.textContent = 'Please select coverage amount';
        isValid = false;
    }

    // Validate Premium Paying Term
    if (!planTypeInput.value) {
        errorElements.planType.textContent = 'Please select premium paying term';
        isValid = false;
    }

    // Validate Policy Term
    if (!policyTermInput.value) {
        errorElements.policyTerm.textContent = 'Please select policy term';
        isValid = false;
    }

    return isValid;
}

// ============================================
// Fetch Premium from Data
// ============================================
function getPremium(gender, coverage, planType, age) {
    try {
        const genderData = premiumData[gender];
        if (!genderData) {
            throw new Error('Invalid gender');
        }

        const coverageData = genderData[coverage];
        if (!coverageData) {
            throw new Error('Invalid coverage');
        }

        const planData = coverageData[planType];
        if (!planData) {
            throw new Error('Invalid premium paying term');
        }

        const premium = planData[age];
        if (premium === undefined) {
            throw new Error(`Premium not available for age ${age}`);
        }

        return premium;
    } catch (error) {
        return null;
    }
}

// ============================================
// Get Coverage Period
// ============================================
function getCoveragePeriod(age, policyTerm) {
    const endAgeMap = {
        "till60": 60,
        "till70": 70,
        "till75": 75
    };

    const endAge = endAgeMap[policyTerm];
    if (endAge) {
        return `${age} to ${endAge} years`;
    }
    return '-';
}

// ============================================
// Get Display Labels
// ============================================
function getDisplayLabel(type, value) {
    const labels = {
        coverage: {
            "50L": "₹50 Lakhs",
            "1Cr": "₹1 Crore"
        },
        planType: {
            "regular": "Regular Premium",
            "10pay": "10 Pay",
            "till60": "Pay till 60"
        },
        policyTerm: {
            "till60": "Upto 60",
            "till70": "Upto 70",
            "till75": "Upto 75"
        },
        gender: {
            "male": "Male",
            "female": "Female"
        }
    };

    return labels[type]?.[value] || value;
}

// ============================================
// Display Results
// ============================================
function displayResults(data) {
    document.getElementById('resultName').textContent = data.name;
    document.getElementById('resultGender').textContent = getDisplayLabel('gender', data.gender);
    document.getElementById('resultAge').textContent = data.age;
    document.getElementById('resultCoverage').textContent = getDisplayLabel('coverage', data.coverage);
    document.getElementById('resultPlanType').textContent = getDisplayLabel('planType', data.planType);
    document.getElementById('resultCoveragePeriod').textContent = getCoveragePeriod(data.age, data.policyTerm);
    document.getElementById('resultPremium').textContent = formatIndianCurrency(data.premium);
    document.getElementById('resultMonthlyPremium').textContent = formatIndianCurrency(data.premium / 12);

    // Show result section with animation
    resultSection.classList.add('show');

    // Smooth scroll to results (on mobile)
    if (window.innerWidth <= 768) {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============================================
// Handle Form Submission
// ============================================
form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
        return;
    }

    // Get form values
    const name = nameInput.value.trim();
    const gender = Array.from(genderInput).find(radio => radio.checked).value;
    const age = calculateAge(dobInput.value);
    const coverage = coverageInput.value;
    const planType = planTypeInput.value;
    const policyTerm = policyTermInput.value;

    // Fetch premium
    const premium = getPremium(gender, coverage, planType, age);

    if (premium === null) {
        errorElements.dob.textContent = 'Premium not available for selected age and plan combination';
        return;
    }

    // Display results
    displayResults({
        name,
        gender,
        age,
        coverage,
        planType,
        policyTerm,
        premium
    });
});

// ============================================
// Handle Reset Button
// ============================================
form.addEventListener('reset', function () {
    clearAllErrors();
    ageInput.value = '';
    resultSection.classList.remove('show');
});

// ============================================
// Clear errors on input
// ============================================
nameInput.addEventListener('input', () => clearError('name'));
Array.from(genderInput).forEach(input => {
    input.addEventListener('change', () => clearError('gender'));
});
coverageInput.addEventListener('change', () => clearError('coverage'));
planTypeInput.addEventListener('change', () => clearError('planType'));
policyTermInput.addEventListener('change', () => clearError('policyTerm'));
