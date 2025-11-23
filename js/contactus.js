document.addEventListener("DOMContentLoaded", function () {
            const inputs = {
                name: document.getElementById('nameInput'),
                email: document.getElementById('emailInput'),
                phone: document.getElementById('phoneInput'),
                age: document.getElementById('ageInput'),
                pass: document.getElementById('passInput'),
                repass: document.getElementById('repassInput')
            };
            const msgs = {
                name: document.getElementById('nameMsg'),
                email: document.getElementById('emailMsg'),
                phone: document.getElementById('phoneMsg'),
                age: document.getElementById('ageMsg'),
                pass: document.getElementById('passMsg'),
                repass: document.getElementById('repassMsg')
            };
            const submitBtn = document.getElementById('submitBtn');
            const regex = {
                name: /^[a-zA-Z\s]{3,}$/,
                email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                phone: /^(010|011|012|015)\d{8}$/,
                age: /^(1[0-9]{0,2}|100|[1-9][0-9]?)$/,
                pass: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
            };
            const valid = {
                name: false, email: false, phone: false, age: false, pass: false, repass: false
            };
            function showError(input, msg) {
                msg.classList.remove('d-none');
                input.classList.add('is-invalid');
                input.classList.remove('is-valid');
            }
            function showSuccess(input, msg) {
                msg.classList.add('d-none');
                input.classList.add('is-valid');
                input.classList.remove('is-invalid');
            }
            function checkAll() {
                const allOk = Object.values(valid).every(v => v === true);
                submitBtn.disabled = !allOk;
                submitBtn.classList.toggle('btn-danger', allOk);
                submitBtn.classList.toggle('btn-outline-danger', !allOk);
            }
            function validate(input, pattern, key) {
                const value = input.value.trim();
                if (pattern.test(value)) {
                    showSuccess(input, msgs[key]);
                    valid[key] = true;
                } else {
                    showError(input, msgs[key]);
                    valid[key] = false;
                }
                checkAll();
            }
            function validateRepass() {
                const p1 = inputs.pass.value.trim();
                const p2 = inputs.repass.value;
                if (p2 && p1 === p2 && regex.pass.test(p1)) {
                    showSuccess(inputs.repass, msgs.repass);
                    valid.repass = true;
                } else if (p2) {
                    showError(inputs.repass, msgs.repass);
                    valid.repass = false;
                } else {
                    msgs.repass.classList.add('d-none');
                    inputs.repass.classList.remove('is-valid', 'is-invalid');
                    valid.repass = false;
                }
                checkAll();
            }
            inputs.name.addEventListener('input',   () => validate(inputs.name,   regex.name,  'name'));
            inputs.email.addEventListener('input',  () => validate(inputs.email,  regex.email, 'email'));
            inputs.phone.addEventListener('input',  () => validate(inputs.phone,  regex.phone, 'phone'));
            inputs.age.addEventListener('input',    () => validate(inputs.age,    regex.age,   'age'));
            inputs.pass.addEventListener('input',   () => {
                validate(inputs.pass, regex.pass, 'pass');
                if (inputs.repass.value) validateRepass();
            });
            inputs.repass.addEventListener('input', validateRepass);
            submitBtn.addEventListener('click', () => {
                if (!submitBtn.disabled) {
                    alert('Form submitted successfully! ');
                }
            });
        });