import { useState, useEffect, useCallback } from "react";

const defaultRoutines = {
  Morning: {
    steps: [
      { id: 1, label: "Wake Up", icon: "⏰", time: "7:00 AM" },
      {
        id: 2,
        label: "Brush Teeth and Take a Bath",
        icon: "🪥🛁",
        time: "7:10 AM",
      },
      { id: 3, label: "Get Dressed", icon: "👕", time: "7:30 AM" },
      { id: 4, label: "Eat Breakfast", icon: "🍳", time: "7:45 AM" },
      { id: 5, label: "Pack Backpack", icon: "🎒", time: "8:00 AM" },
    ],
  },
  Evening: {
    steps: [
      { id: 6, label: "Return Home", icon: "🏠", time: "4:00 PM" },
      { id: 7, label: "Eat Dinner", icon: "🍽️", time: "6:00 PM" },
      { id: 8, label: "Do Homework", icon: "📚", time: "7:00 PM" },
      { id: 9, label: "Relax Time", icon: "📺", time: "8:00 PM" },
    ],
  },
  Night: {
    steps: [
      { id: 10, label: "Brush Teeth", icon: "🪥", time: "8:30 PM" },
      { id: 11, label: "Wear Pajamas", icon: "🛌", time: "8:45 PM" },
      { id: 12, label: "Story Time", icon: "📖", time: "9:00 PM" },
      { id: 13, label: "Go to Bed", icon: "🌙", time: "9:30 PM" },
    ],
  },
};

function CurrentTaskPopup({ task, onClose }) {
  if (!task) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full animate-pop-in">
        <div className="text-center">
          <span className="text-6xl block mb-4">{task.icon}</span>
          <h3 className="text-2xl font-bold text-blue-800 mb-2">
            It's Time For:
          </h3>
          <p className="text-xl font-medium mb-4">{task.label}</p>
          <p className="text-lg text-gray-600 mb-6">Scheduled at {task.time}</p>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}

export default function RoutineReminder({ onClose, user }) {
  const [routines, setRoutines] = useState(null);
  const [routineType, setRoutineType] = useState("Morning");
  const [currentTime, setCurrentTime] = useState("");
  const [currentStep, setCurrentStep] = useState(null);
  const [showCurrentTask, setShowCurrentTask] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editStep, setEditStep] = useState(null);
  const [newTime, setNewTime] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRoutine = async () => {
      let userRoutine = user?.routine;
      if (!userRoutine) {
        await user.update({ routine: defaultRoutines });
        userRoutine = defaultRoutines;
      }
      setRoutines(userRoutine);
      setLoading(false);
    };
    loadRoutine();
  }, [user]);

  const getCurrentRoutineType = useCallback(() => {
    const hours = new Date().getHours();
    if (hours >= 4 && hours < 12) return "Morning";
    if (hours >= 12 && hours < 20) return "Evening";
    return "Night";
  }, []);

  const checkForReminders = useCallback(() => {
    if (!routines) return;
    const now = new Date();
    const nowTime = now.getTime();

    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    setCurrentTime(`${displayHours}:${minutes} ${ampm}`);

    const activeRoutineType = getCurrentRoutineType();
    setRoutineType(activeRoutineType);

    const currentRoutine = routines[activeRoutineType]?.steps || [];
    let latestStep = null;

    for (const step of currentRoutine) {
      const [time, period] = step.time.split(" ");
      const [hourStr, minuteStr] = time.split(":");
      let stepHour = parseInt(hourStr, 10);
      const stepMinute = parseInt(minuteStr, 10);

      if (period === "PM" && stepHour !== 12) stepHour += 12;
      if (period === "AM" && stepHour === 12) stepHour = 0;

      const stepTime = new Date();
      stepTime.setHours(stepHour, stepMinute, 0, 0);
      const stepTimestamp = stepTime.getTime();

      if (
        nowTime >= stepTimestamp - 30000 &&
        nowTime <= stepTimestamp + 90000
      ) {
        latestStep = step;
      }
    }

    if (latestStep?.id !== currentStep?.id) {
      setCurrentStep(latestStep);
      if (latestStep) {
        setShowCurrentTask(true);
      }
    }
  }, [currentStep, routines, getCurrentRoutineType]);

  useEffect(() => {
    checkForReminders();
    const interval = setInterval(checkForReminders, 30000);
    return () => clearInterval(interval);
  }, [checkForReminders]);

  const startEditing = (step) => {
    setEditStep(step);
    setNewTime(convertTo24Hour(step.time));
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setEditStep(null);
    setNewTime("");
  };

  const saveEdit = async () => {
    const updated = { ...routines };
    const steps = [...updated[routineType].steps];
    const idx = steps.findIndex((s) => s.id === editStep.id);
    if (idx !== -1) {
      const formattedTime = convertTo12Hour(newTime);
      steps[idx] = { ...steps[idx], time: formattedTime };
      updated[routineType].steps = steps;
      setRoutines(updated);
      await user.update({ routine: updated });
    }
    cancelEditing();
  };

  const convertTo12Hour = (time24) => {
    const [h, m] = time24.split(":");
    let hour = parseInt(h, 10);
    const minute = m.padStart(2, "0");
    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
  };

  const convertTo24Hour = (time12) => {
    const [time, modifier] = time12.split(" ");
    let [hours, minutes] = time.split(":");
    hours = parseInt(hours, 10);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    return `${hours.toString().padStart(2, "0")}:${minutes}`;
  };

  if (loading || !routines) {
    return (
      <div className="text-center text-lg text-blue-800">
        Loading routine...
      </div>
    );
  }

  return (
    <>
      {showCurrentTask && currentStep && (
        <CurrentTaskPopup
          task={currentStep}
          onClose={() => setShowCurrentTask(false)}
        />
      )}

      <div className="fixed inset-0 bg-blue-50 flex items-center justify-center p-4 text-center overflow-hidden">
        <img
          src="/assets/back.png"
          alt="Back"
          onClick={onClose}
          className="absolute top-4 left-4 w-12 md:w-14 cursor-pointer hover:scale-110 transition"
        />
        <div className="max-w-xl w-full bg-white rounded-xl shadow-lg p-4 md:p-6 overflow-y-auto max-h-[90vh] relative">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-800 mb-4">
            🕒 Daily Routine Reminder
          </h2>

          <div className="text-black text-3xl md:text-4xl font-mono bg-blue-100 p-3 rounded-lg mb-4">
            {currentTime}
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {Object.keys(routines).map((type) => (
              <button
                key={type}
                onClick={() => setRoutineType(type)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  type === routineType
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-3 mb-6">
            {routines[routineType]?.steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-center p-3 rounded-lg ${
                  currentStep?.id === step.id
                    ? "bg-blue-100 border-2 border-blue-400"
                    : "bg-white border-2 border-blue-100"
                }`}
              >
                {editing && editStep?.id === step.id ? (
                  <div className="w-full flex flex-col md:flex-row gap-2 items-center">
                    <div className="text-2xl mr-2">{step.icon}</div>
                    <div className="text-black text-lg flex-1">
                      {step.label}
                    </div>
                    <input
                      type="time"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="p-2 border rounded w-32"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={saveEdit}
                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="text-2xl mr-3">{step.icon}</span>
                    <div className="flex-1 text-left">
                      <span className="text-black text-lg font-medium block">
                        {step.label}
                      </span>
                      <span className="text-sm text-gray-500">{step.time}</span>
                    </div>
                    {currentStep?.id === step.id && (
                      <span className="ml-auto animate-pulse text-blue-600 mr-4">
                        NOW
                      </span>
                    )}
                    <button
                      onClick={() => startEditing(step)}
                      className="ml-2 px-3 py-1 bg-yellow-100 text-yellow-600 rounded text-sm hover:bg-yellow-200"
                    >
                      Edit
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
