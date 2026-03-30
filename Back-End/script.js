/* =========================================
   ១. ការកំណត់ទិន្នន័យដំបូង
   ========================================= */
let storeItems = [];
let editIndex = null;

// Load ទិន្នន័យពី localStorage
function loadStoreItems() {
  const saved = localStorage.getItem("storeItems");
  if (saved) {
    storeItems = JSON.parse(saved);
  } else {
    storeItems = [];
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const savedUser = localStorage.getItem("rememberedUser");
  const userEmailInput = document.getElementById("userEmail");
  const passwordInput = document.getElementById("password");
  const rememberCheckbox = document.querySelector('.remember-me input');

  // Event Delegation for Edit & Delete buttons
  const tbody = document.getElementById('product-list');
  if (tbody) {
    tbody.addEventListener('click', function(e) {
      const row = e.target.closest('tr');
      if (!row) return;
      
      const index = parseInt(row.getAttribute('data-index'));

      if (e.target.classList.contains('btn-edit')) {
        editProduct(index);
      } 
      else if (e.target.classList.contains('btn-delete')) {
        deleteProduct(index);
      }
    });
  }

  // Auto-fill Remember Me
  if (savedUser && userEmailInput) {
    userEmailInput.value = savedUser;
    if (rememberCheckbox) rememberCheckbox.checked = true;

    if (passwordInput) {
      setTimeout(() => { passwordInput.value = ""; }, 10);
    }
  }

  loadStoreItems();     
  renderStoreTable();   
});

/* =========================================
   ២. ប្រព័ន្ធ Login & Logout
   ========================================= */
function checkLogin() {
  const btn = document.querySelector(".btn-sign-in");
  const email = document.getElementById("userEmail").value;
  const pass = document.getElementById("password").value;
  const loginForm = document.getElementById("login-form");
  const dashboard = document.getElementById("admin-dashboard");
  const skyElements = document.querySelector(".sky-elements");
  const rememberCheckbox = document.querySelector('.remember-me input');

  btn.classList.add("loading");

  setTimeout(() => {
    if (email === "admin" && pass === "123") {

      if (rememberCheckbox && rememberCheckbox.checked) {
        localStorage.setItem("rememberedUser", email);
      } else {
        localStorage.removeItem("rememberedUser");
      }

      loginForm.style.transition = "0.6s cubic-bezier(0.4, 0, 0.2, 1)";
      loginForm.style.transform = "scale(0.8) translateY(-30px)";
      loginForm.style.opacity = "0";

      setTimeout(() => {
        loginForm.style.display = "none";
        if (skyElements) skyElements.classList.add("hide-sky");

        dashboard.classList.add("show-dash");
        dashboard.classList.remove("hidden-dash");

        document.body.style.background = "#f1f5f9";
        document.body.style.overflow = "auto";

        dashboard.style.animation = "zoomInDashboard 0.6s ease-out forwards";
      }, 600);
    } else {
      btn.classList.remove("loading");
      loginForm.style.animation = "shake 0.5s ease-in-out";
      alert("ព័ត៌មានមិនត្រឹមត្រូវ! សូមព្យាយាមម្ដងទៀត។");

      const errorMsg = document.getElementById("error-message");
      if (errorMsg) errorMsg.classList.remove("hidden");
    }
  }, 1200);
}

function logout() {
  if (confirm("តើអ្នកចង់ចាកចេញមែនទេ?")) {
    location.reload();
  }
}

// Toggle Password
const togglePassword = document.getElementById("togglePassword");
if (togglePassword) {
  togglePassword.addEventListener("click", function () {
    const passwordInput = document.getElementById("password");
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    this.classList.toggle("fa-eye");
    this.classList.toggle("fa-eye-slash");
  });
}

/* =========================================
   ៣. Preview Image
   ========================================= */
const fileInput = document.getElementById("file-input");
if (fileInput) {
  fileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        document.getElementById("preview-img").src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
}

function generatePDF() { window.print(); }

/* =========================================
   ៤. Sidebar Tab Navigation
   ========================================= */
function switchTab(tabName) {
  const sections = document.querySelectorAll('main > div');
  sections.forEach(sec => sec.classList.add('hidden-dash'));

  const activeSection = document.getElementById(`section-${tabName}`);
  if (activeSection) activeSection.classList.remove('hidden-dash');

  const menuItems = document.querySelectorAll('#sidebar .side-menu li');
  menuItems.forEach(item => item.classList.remove('active'));

  const activeMenu = document.getElementById(`menu-${tabName}`);
  if (activeMenu) activeMenu.classList.add('active');
}

/* =========================================
   ៥. Theme Switch
   ========================================= */
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
if (menuToggle && sidebar) {
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("hide");
  });
}

const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
  document.documentElement.setAttribute('data-theme', currentTheme);
  if (currentTheme === 'dark') toggleSwitch.checked = true;
}

function switchTheme(e) {
  if (e.target.checked) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }
}
toggleSwitch.addEventListener('change', switchTheme);

/* =========================================
   ៦. PRODUCT MANAGEMENT FUNCTIONS
   ========================================= */

function saveData() {
  const titleInput = document.getElementById('productTitle');
  const priceInput = document.getElementById('productPrice');
  const previewImg = document.getElementById('preview-img');

  if (titleInput.value.trim() === "" || priceInput.value.trim() === "") {
    alert("សូមបំពេញព័ត៌មានឱ្យគ្រប់គ្រាន់!");
    return;
  }

  const productData = {
    image: previewImg.src,
    title: titleInput.value,
    price: parseFloat(priceInput.value)
  };

  if (editIndex !== null) {
    storeItems[editIndex] = productData;
    editIndex = null;

    const alertBox = document.getElementById("update-alert");
    if (alertBox) {
      alertBox.innerHTML = "✅ Updated Product Successfully!";
      alertBox.classList.remove("hidden-dash");
      setTimeout(() => { alertBox.classList.add("hidden-dash"); }, 3000);
    }
  } else {
    storeItems.push(productData);
  }

  // Save to localStorage
  localStorage.setItem("storeItems", JSON.stringify(storeItems));
  localStorage.setItem("frontendData", JSON.stringify(productData));

  renderStoreTable();
  clearForm();
  switchTab('store');

  alert("រក្សាទុកបានជោគជ័យ ✅");
}
function editProduct(index) {
  const item = storeItems[index];
  if (!item) return;

  document.getElementById('productTitle').value = item.title;
  document.getElementById('productPrice').value = item.price;
  document.getElementById('preview-img').src = item.image;

  editIndex = index;
  switchTab('dashboard');
}

function renderStoreTable() {
  const tbody = document.getElementById('product-list');
  if (!tbody) return;
  
  tbody.innerHTML = "";

  storeItems.forEach((item, index) => {
    const row = `
      <tr data-index="${index}">
        <td><img src="${item.image}" class="product-thumb" style="width: 50px; border-radius: 5px;"></td>
        <td>${item.title}</td>
        <td style="color: #27ae60; font-weight: bold;">$${item.price.toFixed(2)}</td>
        <td>
          <button class="btn-edit">Edit</button>
          <button class="btn-delete">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function clearForm() {
  document.getElementById("productTitle").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("preview-img").src = "https://via.placeholder.com/150";
  if (fileInput) fileInput.value = "";
}

function deleteProduct(index) {
  if (confirm("តើអ្នកប្រាកដថាចង់លុបទិន្នន័យនេះមែនទេ?")) {
    storeItems.splice(index, 1);

    localStorage.setItem("storeItems", JSON.stringify(storeItems));
    localStorage.removeItem("frontendData");

    renderStoreTable();
    alert("✅ លុបបានជោគជ័យ!");
  }
}