<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LearnLink Caribbean</title>

  <script src="https://cdn.tailwindcss.com"></script>

  <style>
    body {
      font-family: Arial, sans-serif;
    }
  </style>
</head>

<body class="bg-slate-100 text-slate-900">

  <!-- Navbar -->
  <nav class="bg-blue-900 text-white px-8 py-4 flex flex-col md:flex-row justify-between items-center shadow-lg">
    <div>
      <h1 class="text-3xl font-bold">LearnLink Caribbean</h1>
      <p class="text-sm text-blue-200">
        Connecting Caribbean Students & Tutors
      </p>
    </div>

    <div class="flex gap-6 mt-4 md:mt-0 text-sm md:text-base">
      <a href="#subjects" class="hover:text-cyan-300">Subjects</a>
      <a href="#tutors" class="hover:text-cyan-300">Tutors</a>
      <a href="#papers" class="hover:text-cyan-300">Past Papers</a>
      <a href="#apply" class="hover:text-cyan-300">Become a Tutor</a>
    </div>
  </nav>

  <!-- Hero -->
  <section class="bg-gradient-to-r from-cyan-700 to-blue-900 text-white px-8 py-20 text-center">
    <h2 class="text-5xl font-bold mb-6">
      Caribbean Online Learning Platform
    </h2>

    <p class="max-w-3xl mx-auto text-lg leading-relaxed">
      Access free CSEC, CAPE and SEA past papers while connecting with experienced Caribbean tutors for online and physical lessons.
    </p>

    <!-- Search Bar -->
    <div class="bg-white rounded-2xl p-6 mt-10 max-w-5xl mx-auto shadow-2xl grid md:grid-cols-4 gap-4 text-black">
      <input
        type="text"
        id="subjectSearch"
        placeholder="Search Subject"
        class="border p-3 rounded-xl"
      />

      <select id="examFilter" class="border p-3 rounded-xl">
        <option value="">Exam Type</option>
        <option>CSEC</option>
        <option>CAPE Unit 1</option>
        <option>CAPE Unit 2</option>
        <option>SEA</option>
      </select>

      <select id="experienceFilter" class="border p-3 rounded-xl">
        <option value="">Years of Experience</option>
        <option>1-3 Years</option>
        <option>4-6 Years</option>
        <option>7+ Years</option>
      </select>

      <button onclick="filterSubjects()" class="bg-blue-900 text-white rounded-xl hover:bg-blue-700 transition font-semibold py-3">
        Search
      </button>
    </div>
  </section>

  <!-- Subject Areas -->
  <section id="subjects" class="px-8 py-16">
    <h2 class="text-4xl font-bold mb-10 text-center">
      Subject Areas
    </h2>

    <div id="subjectContainer" class="grid lg:grid-cols-2 gap-10">

      <!-- Mathematics -->
      <div class="subject-card bg-white rounded-3xl shadow-xl overflow-hidden" data-subject="Mathematics" data-exam="CSEC">
        <div class="bg-blue-900 text-white p-6">
          <h3 class="text-3xl font-bold">Mathematics</h3>
          <p class="text-blue-200">CSEC</p>
        </div>

        <div class="p-6 space-y-8">
          <!-- Papers -->
          <div id="papers">
            <h4 class="text-2xl font-semibold mb-4">Free Past Papers</h4>

            <div class="space-y-3">
              <div class="flex justify-between items-center border rounded-xl p-4 hover:bg-slate-50">
                <span>2024 Paper 1</span>
                <button class="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700">
                  Download
                </button>
              </div>

              <div class="flex justify-between items-center border rounded-xl p-4 hover:bg-slate-50">
                <span>2023 Paper 2</span>
                <button class="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700">
                  Download
                </button>
              </div>
            </div>
          </div>

          <!-- Tutors -->
          <div id="tutors">
            <h4 class="text-2xl font-semibold mb-4">Available Tutors</h4>

            <div class="space-y-5">
              <div class="border rounded-2xl p-5 bg-slate-50">
                <div class="flex flex-col md:flex-row md:justify-between gap-4">
                  <div>
                    <h5 class="text-xl font-bold">Aaliyah Joseph</h5>
                    <p class="text-slate-600">
                      BSc Mathematics, CAPE Distinctions
                    </p>
                    <p>
                      <span class="font-semibold">Experience:</span>
                      7 Years
                    </p>
                  </div>

                  <div class="text-right">
                    <p class="font-semibold text-cyan-700">Online</p>
                    <p class="font-bold text-lg">$150 TTD/hr</p>
                  </div>
                </div>

                <div class="flex gap-4 mt-5">
                  <button class="bg-blue-900 text-white px-4 py-2 rounded-xl hover:bg-blue-700">
                    View Profile
                  </button>

                  <button class="bg-cyan-600 text-white px-4 py-2 rounded-xl hover:bg-cyan-700">
                    Contact Tutor
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Physics -->
      <div class="subject-card bg-white rounded-3xl shadow-xl overflow-hidden" data-subject="Physics" data-exam="CAPE Unit 1">
        <div class="bg-blue-900 text-white p-6">
          <h3 class="text-3xl font-bold">Physics</h3>
          <p class="text-blue-200">CAPE Unit 1 & Unit 2</p>
        </div>

        <div class="p-6 space-y-8">
          <div>
            <h4 class="text-2xl font-semibold mb-4">Free Past Papers</h4>

            <div class="space-y-3">
              <div class="flex justify-between items-center border rounded-xl p-4 hover:bg-slate-50">
                <span>2024 Unit 1</span>
                <button class="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700">
                  Download
                </button>
              </div>
            </div>
          </div>

          <div>
            <h4 class="text-2xl font-semibold mb-4">Available Tutors</h4>

            <div class="border rounded-2xl p-5 bg-slate-50">
              <div class="flex flex-col md:flex-row md:justify-between gap-4">
                <div>
                  <h5 class="text-xl font-bold">Kareem Charles</h5>
                  <p class="text-slate-600">MSc Physics</p>
                  <p>
                    <span class="font-semibold">Experience:</span>
                    6 Years
                  </p>
                </div>

                <div class="text-right">
                  <p class="font-semibold text-cyan-700">Online</p>
                  <p class="font-bold text-lg">$180 TTD/hr</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- Tutor Application -->
  <section id="apply" class="bg-blue-950 text-white px-8 py-20">
    <div class="max-w-5xl mx-auto bg-white text-black rounded-3xl p-10 shadow-2xl">
      <h2 class="text-4xl font-bold mb-8 text-center">
        Become a Tutor
      </h2>

      <form class="grid md:grid-cols-2 gap-6">
        <input type="text" placeholder="Full Name" class="border p-4 rounded-xl" />
        <input type="email" placeholder="Email Address" class="border p-4 rounded-xl" />
        <input type="text" placeholder="Years of Experience" class="border p-4 rounded-xl" />
        <input type="text" placeholder="Qualifications" class="border p-4 rounded-xl" />
        <input type="text" placeholder="CSEC/CAPE Results" class="border p-4 rounded-xl" />
        <input type="text" placeholder="Subjects Offered" class="border p-4 rounded-xl" />
        <input type="text" placeholder="Lesson Prices" class="border p-4 rounded-xl" />

        <select class="border p-4 rounded-xl">
          <option>Session Type</option>
          <option>Online</option>
          <option>Physical</option>
          <option>Both</option>
        </select>

        <div class="md:col-span-2">
          <label class="block font-semibold mb-2">
            Upload Profile Picture
          </label>
          <input type="file" class="border p-4 rounded-xl w-full" />
        </div>

        <div class="md:col-span-2">
          <label class="block font-semibold mb-2">
            Upload Notes / Files
          </label>
          <input type="file" multiple class="border p-4 rounded-xl w-full" />
        </div>

        <div class="md:col-span-2">
          <label class="block font-semibold mb-2">
            Upload Class Recordings
          </label>
          <input type="file" multiple class="border p-4 rounded-xl w-full" />
        </div>

        <div class="md:col-span-2 text-center mt-4">
          <button type="submit" class="bg-blue-900 text-white px-10 py-4 rounded-2xl hover:bg-blue-700 text-lg font-semibold">
            Submit Application
          </button>
        </div>
      </form>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-blue-950 text-white px-8 py-10">
    <div class="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
      <div>
        <h3 class="text-2xl font-bold mb-4">LearnLink Caribbean</h3>
        <p>
          Supporting Caribbean students through quality tutoring and free educational resources.
        </p>
      </div>

      <div>
        <h4 class="text-xl font-semibold mb-3">Examinations</h4>
        <ul class="space-y-2 text-blue-200">
          <li>CSEC</li>
          <li>CAPE Unit 1</li>
          <li>CAPE Unit 2</li>
          <li>SEA</li>
        </ul>
      </div>

      <div>
        <h4 class="text-xl font-semibold mb-3">Contact</h4>
        <p>Email: support@learnlinkcaribbean.com</p>
        <p>Trinidad & Tobago</p>
      </div>
    </div>
  </footer>

  <script>
    function filterSubjects() {
      const subjectInput = document.getElementById('subjectSearch').value.toLowerCase();
      const examInput = document.getElementById('examFilter').value.toLowerCase();

      const cards = document.querySelectorAll('.subject-card');

      cards.forEach(card => {
        const subject = card.dataset.subject.toLowerCase();
        const exam = card.dataset.exam.toLowerCase();

        const subjectMatch = subject.includes(subjectInput);
        const examMatch = examInput === '' || exam.includes(examInput);

        if (subjectMatch && examMatch) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    }
  </script>

</body>
</html>
