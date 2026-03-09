document.addEventListener("DOMContentLoaded", () => {
  // 1. Intersection Observer for Fade-In Animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

  // 2. Mock Data for Upcoming Sessions
  const upcomingSessions = [
    {
      host: "Dr. Sarah Jenkins",
      title: "Deep Work: Literature Review",
      time: "Today, 2:00 PM - 4:00 PM",
      attendees: 8,
      maxAttendees: 12,
    },
    {
      host: "Prof. Michael Chen",
      title: "Grant Writing Sprint",
      time: "Today, 5:00 PM - 6:30 PM",
      attendees: 11,
      maxAttendees: 15,
    },
    {
      host: "Elena R. (PhD Candidate)",
      title: "Thesis Chapter 4 - No Distractions",
      time: "Tomorrow, 9:00 AM - 11:00 AM",
      attendees: 4,
      maxAttendees: 10,
    },
  ];

  // 3. Render Sessions dynamically
  const sessionsContainer = document.getElementById("sessions-container");

  upcomingSessions.forEach((session) => {
    const sessionCard = document.createElement("div");
    sessionCard.className =
      "bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:border-brand-500 hover:shadow-md transition-all cursor-pointer";

    // Calculate spots left
    const spotsLeft = session.maxAttendees - session.attendees;
    const spotText =
      spotsLeft <= 3
        ? `<span class="text-orange-500 font-medium">Only ${spotsLeft} spots left</span>`
        : `<span class="text-gray-500">${session.attendees}/${session.maxAttendees} joined</span>`;

    sessionCard.innerHTML = `
                    <div class="mb-4 sm:mb-0">
                        <div class="flex items-center gap-3 mb-1">
                            <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600">
                                ${session.host.charAt(0)}
                            </div>
                            <h4 class="font-bold text-gray-900">${session.title}</h4>
                        </div>
                        <p class="text-sm text-gray-600 ml-11">Hosted by ${session.host} &bull; ${session.time}</p>
                    </div>
                    <div class="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                        <div class="text-sm">
                            ${spotText}
                        </div>
                        <button class="bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-2 px-5 rounded-lg transition-colors" onclick="alert('Redirecting to sign-up for: ${session.title}')">
                            RSVP
                        </button>
                    </div>
                `;
    sessionsContainer.appendChild(sessionCard);
  });
});
