import React, { useState, useEffect } from 'react';
import { Calendar, TrendingUp, BookOpen, Dumbbell, CheckCircle, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

const KettlebellTrainer = () => {
  const [currentView, setCurrentView] = useState('home');
  const [completedSets, setCompletedSets] = useState({});
  const [logbook, setLogbook] = useState([]);
  const [showScheduleOptions, setShowScheduleOptions] = useState(false);
  const [selectedTrainingDate, setSelectedTrainingDate] = useState(null);
  const [progressionData, setProgressionData] = useState({
    'Clean & Press': { weight: 24, reps: 5, easyWeeks: 0 }
  });

  const trainingPlan = {
    warmup: [
      { name: 'Arm Circles', detail: '10 vorwärts, 10 rückwärts' },
      { name: 'Halo', detail: '5/Richtung (12kg)' },
      { name: 'Cossack Squats', detail: '5/Seite (Bodyweight)' },
      { name: 'KB Swings', detail: '10 Reps (16kg - locker)' }
    ],
    monday: {
      name: 'Haupttraining + Get-Ups',
      duration: '34 Min',
      blocks: [
        {
          name: 'Supersatz A',
          rounds: '3–4 Runden',
          pause: '90 Sek',
          exercises: [
            { name: 'Clean & Press', detail: '5 Reps/Seite (24kg)' },
            { name: 'Klimmzüge', detail: '5–8 Reps' }
          ]
        },
        {
          name: 'Supersatz B',
          rounds: '3 Runden',
          pause: '90 Sek',
          exercises: [
            { name: 'Goblet Squat', detail: '8 Reps (24kg)' },
            { name: 'Turkish Get-Up', detail: '3 Reps/Seite (12 oder 16kg)' }
          ]
        },
        {
          name: 'Supersatz C',
          rounds: '3 Runden',
          pause: '60 Sek',
          exercises: [
            { name: 'Single Arm Swings', detail: '10 Reps/Seite (24kg)' },
            { name: 'Dips', detail: '8–10 Reps' }
          ]
        }
      ]
    },
    wednesday: {
      name: 'Cardio AMRAP',
      duration: '20 Min',
      description: '20 Minuten – So viele Runden wie möglich',
      exercises: [
        { name: 'Single Arm Swings', detail: '10 Reps/Seite (16kg)' },
        { name: 'Renegade Rows', detail: '6 Reps/Seite (2×12kg)' },
        { name: 'Goblet Squats + Hold', detail: '8 Reps + 3 Sek Hold unten (16kg)' },
        { name: 'Double KB Swings', detail: '10 Reps (2×16kg)' }
      ]
    },
    friday: {
      name: 'Haupttraining + Windmills',
      duration: '34 Min',
      blocks: [
        {
          name: 'Supersatz A',
          rounds: '3–4 Runden',
          pause: '90 Sek',
          exercises: [
            { name: 'Clean & Press', detail: '5 Reps/Seite (24kg)' },
            { name: 'Klimmzüge', detail: '5–8 Reps' }
          ]
        },
        {
          name: 'Supersatz B',
          rounds: '3 Runden',
          pause: '90 Sek',
          exercises: [
            { name: 'Goblet Squat', detail: '8 Reps (24kg)' },
            { name: 'Windmill', detail: '5 Reps/Seite (16kg)' }
          ]
        },
        {
          name: 'Supersatz C',
          rounds: '3 Runden',
          pause: '60 Sek',
          exercises: [
            { name: 'Single Arm Swings', detail: '10 Reps/Seite (24kg)' },
            { name: 'Dips', detail: '8–10 Reps' }
          ]
        }
      ]
    }
  };

  const getTodayTraining = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()];
    
    if (today === 'monday') return { day: 'Montag', training: trainingPlan.monday };
    if (today === 'wednesday') return { day: 'Mittwoch', training: trainingPlan.wednesday };
    if (today === 'friday') return { day: 'Freitag', training: trainingPlan.friday };
    return { day: null, training: null };
  };

  const getScheduledTraining = (day) => {
    if (day === 'monday') return { day: 'Montag', training: trainingPlan.monday };
    if (day === 'wednesday') return { day: 'Mittwoch', training: trainingPlan.wednesday };
    if (day === 'friday') return { day: 'Freitag', training: trainingPlan.friday };
    return null;
  };

  const getUpcomingTrainings = () => {
    const trainings = [];
    const currentDay = new Date().getDay();
    
    const schedule = ['monday', 'wednesday', 'friday'];
    for (let i = 0; i < schedule.length; i++) {
      const dayNum = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].indexOf(schedule[i]);
      if (dayNum > currentDay) {
        trainings.push(schedule[i]);
      }
    }
    
    return trainings;
  };

  const toggleSetComplete = (blockId, exerciseId, roundNum) => {
    const key = `${blockId}-${exerciseId}-${roundNum}`;
    setCompletedSets(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const completeWorkout = () => {
    const today = getTodayTraining();
    if (!today.training) return;

    const entry = {
      date: new Date().toISOString(),
      day: today.day,
      trainingName: today.training.name,
      completedSets: { ...completedSets }
    };

    setLogbook(prev => [entry, ...prev]);
    setCompletedSets({});
  };

  const handlePrefixTraining = (day) => {
    const training = getScheduledTraining(day);
    if (training) {
      setSelectedTrainingDate(day);
      setCurrentView('training');
      setShowScheduleOptions(false);
    }
  };

  const HomeView = () => {
    const today = getTodayTraining();
    const dateStr = new Date().toLocaleDateString('de-DE', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric' 
    });

    const upcomingTrainings = getUpcomingTrainings();

    return (
      <div className="p-6 pb-32">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-1">Heute</p>
          <p className="text-sm text-gray-600 capitalize">{dateStr}</p>
        </div>

        {/* Main Card */}
        {today.training ? (
          <div className="bg-white rounded-2xl p-8 mb-6 shadow-sm border border-gray-100">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 mb-4">
                <Dumbbell className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-1">Trainingstag</h2>
              <p className="text-sm text-gray-600 mb-4">{today.training.name}</p>
              <div className="inline-block px-3 py-1 rounded-full bg-blue-50 mb-6">
                <p className="text-xs font-medium text-blue-700">{today.training.duration}</p>
              </div>
              <button
                onClick={() => setCurrentView('training')}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
              >
                Training starten
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 mb-6 shadow-sm border border-gray-100">
            <div className="text-center">
              <div className="text-4xl mb-3">😌</div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Ruhetag</h2>
              <p className="text-sm text-gray-600">Erholung ist wichtig</p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-semibold text-gray-900">{logbook.length}</p>
            <p className="text-xs text-gray-600 mt-1">Trainings</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <p className="text-2xl font-semibold text-gray-900">3×</p>
            <p className="text-xs text-gray-600 mt-1">pro Woche</p>
          </div>
        </div>

        {/* Upcoming Trainings */}
        {upcomingTrainings.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Nächste Trainings</h3>
            <div className="space-y-2">
              {upcomingTrainings.map((day) => {
                const training = getScheduledTraining(day);
                const dayIndex = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].indexOf(day);
                const nextDate = new Date();
                nextDate.setDate(nextDate.getDate() + (dayIndex - nextDate.getDay() + 7) % 7);
                const dateStr = nextDate.toLocaleDateString('de-DE', { month: 'short', day: 'numeric' });

                return (
                  <button
                    key={day}
                    onClick={() => handlePrefixTraining(day)}
                    className="w-full bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{training.day}</p>
                        <p className="text-xs text-gray-600 mt-0.5">{training.training.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{dateStr}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  const TrainingView = () => {
    const training = selectedTrainingDate ? getScheduledTraining(selectedTrainingDate) : getTodayTraining();

    if (!training || !training.training) {
      return <div className="p-6 text-center text-gray-600">Kein Training verfügbar</div>;
    }

    const isBlockBased = !!training.training.blocks;

    return (
      <div className="p-6 pb-32">
        {selectedTrainingDate && (
          <button
            onClick={() => setSelectedTrainingDate(null)}
            className="mb-6 text-sm text-blue-600 hover:text-blue-700"
          >
            ← Zurück
          </button>
        )}

        <h2 className="text-2xl font-semibold text-gray-900 mb-1">{training.training.name}</h2>
        <p className="text-sm text-gray-600 mb-6">{training.training.duration}</p>

        {/* Warmup */}
        <div className="bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-100">
          <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-3">Warm-up</h3>
          <div className="space-y-2">
            {trainingPlan.warmup.map((ex, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-gray-700">{i + 1}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{ex.name}</p>
                  <p className="text-xs text-gray-600">{ex.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Blocks */}
        {isBlockBased ? (
          <div className="space-y-4 mb-6">
            {training.training.blocks.map((block, blockIdx) => (
              <div key={blockIdx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="mb-4 pb-3 border-b border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-900">{block.name}</h3>
                  <div className="flex gap-4 mt-2 text-xs text-gray-600">
                    <span>{block.rounds}</span>
                    <span>Pause: {block.pause}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {block.exercises.map((ex, exIdx) => (
                    <div key={exIdx}>
                      <p className="text-sm font-medium text-gray-900">{ex.name}</p>
                      <p className="text-xs text-gray-600 mt-1">{ex.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">{training.training.description}</h3>
            <div className="space-y-3">
              {training.training.exercises.map((ex, i) => (
                <div key={i}>
                  <p className="text-sm font-medium text-gray-900">{ex.name}</p>
                  <p className="text-xs text-gray-600 mt-1">{ex.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Complete Button */}
        <button
          onClick={completeWorkout}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors"
        >
          Training beendet
        </button>
      </div>
    );
  };

  const OverviewView = () => {
    return (
      <div className="p-6 pb-32">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Wochenplan</h2>

        {/* Montag */}
        <div className="bg-white rounded-xl p-5 mb-3 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">Montag</p>
              <p className="text-xs text-gray-600 mt-1">{trainingPlan.monday.name}</p>
            </div>
            <span className="text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-full">
              {trainingPlan.monday.duration}
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-gray-600">
            <p>Supersatz A: Clean & Press + Klimmzüge</p>
            <p>Supersatz B: Goblet Squat + Turkish Get-Up</p>
            <p>Supersatz C: Single Arm Swings + Dips</p>
          </div>
        </div>

        {/* Mittwoch */}
        <div className="bg-white rounded-xl p-5 mb-3 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">Mittwoch</p>
              <p className="text-xs text-gray-600 mt-1">{trainingPlan.wednesday.name}</p>
            </div>
            <span className="text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-full">
              {trainingPlan.wednesday.duration}
            </span>
          </div>
          <p className="text-xs text-gray-600">Single Arm Swings • Renegade Rows • Goblet Squats • Double KB Swings</p>
          <p className="text-xs text-gray-500 mt-2 italic">So viele Runden wie möglich</p>
        </div>

        {/* Freitag */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">Freitag</p>
              <p className="text-xs text-gray-600 mt-1">{trainingPlan.friday.name}</p>
            </div>
            <span className="text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-full">
              {trainingPlan.friday.duration}
            </span>
          </div>
          <div className="space-y-1.5 text-xs text-gray-600">
            <p>Supersatz A: Clean & Press + Klimmzüge</p>
            <p>Supersatz B: Goblet Squat + Windmill</p>
            <p>Supersatz C: Single Arm Swings + Dips</p>
          </div>
        </div>
      </div>
    );
  };

  const LogbookView = () => {
    return (
      <div className="p-6 pb-32">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Trainingslog</h2>

        {logbook.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600">Noch keine Trainings</p>
          </div>
        ) : (
          <div className="space-y-2">
            {logbook.map((entry, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{entry.day}</p>
                    <p className="text-xs text-gray-600 mt-1">{entry.trainingName}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(entry.date).toLocaleDateString('de-DE')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const ProgressionView = () => {
    return (
      <div className="p-6 pb-32">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Fortschritt</h2>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Clean & Press</h3>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-600 mb-1">Gewicht</p>
              <p className="text-2xl font-semibold text-gray-900">{progressionData['Clean & Press'].weight} kg</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Wiederholungen</p>
              <p className="text-2xl font-semibold text-gray-900">{progressionData['Clean & Press'].reps}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Easy Wochen</p>
              <p className="text-2xl font-semibold text-gray-900">{progressionData['Clean & Press'].easyWeeks}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pb-20">
        {currentView === 'home' && <HomeView />}
        {currentView === 'overview' && <OverviewView />}
        {currentView === 'training' && <TrainingView />}
        {currentView === 'logbook' && <LogbookView />}
        {currentView === 'progression' && <ProgressionView />}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="grid grid-cols-5 h-16">
          <button
            onClick={() => { setCurrentView('home'); setSelectedTrainingDate(null); }}
            className={`flex flex-col items-center justify-center transition-colors ${
              currentView === 'home' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="text-xs mt-1 font-medium">Heute</span>
          </button>
          <button
            onClick={() => setCurrentView('overview')}
            className={`flex flex-col items-center justify-center transition-colors ${
              currentView === 'overview' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-xs mt-1 font-medium">Plan</span>
          </button>
          <button
            onClick={() => setCurrentView('training')}
            className={`flex flex-col items-center justify-center transition-colors ${
              currentView === 'training' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Dumbbell className="w-5 h-5" />
            <span className="text-xs mt-1 font-medium">Training</span>
          </button>
          <button
            onClick={() => setCurrentView('logbook')}
            className={`flex flex-col items-center justify-center transition-colors ${
              currentView === 'logbook' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <CheckCircle className="w-5 h-5" />
            <span className="text-xs mt-1 font-medium">Log</span>
          </button>
          <button
            onClick={() => setCurrentView('progression')}
            className={`flex flex-col items-center justify-center transition-colors ${
              currentView === 'progression' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs mt-1 font-medium">Progress</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default KettlebellTrainer;
