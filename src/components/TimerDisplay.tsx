import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TimerMode, TimerStatus } from '../types';
import { COLORS, FONT_SIZES, SPACING } from '../utils/constants';
import { globalStyles } from '../styles/globalStyles';
import { CircularProgress } from './CircularProgress';

interface TimerDisplayProps {
  mode: TimerMode;
  status: TimerStatus;
  timeLeft: number; // in seconds
  totalTime: number; // in seconds
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onModeSwitch: () => void;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  mode,
  status,
  timeLeft,
  totalTime,
  onStart,
  onPause,
  onReset,
  onModeSwitch,
}) => {
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const progress = totalTime > 0 ? (totalTime - timeLeft) / totalTime : 0;
  const isRunning = status === 'running';
  const isPaused = status === 'paused';
  const isIdle = status === 'idle';
  const isCompleted = status === 'completed';

  const getModeColor = () => {
    return mode === 'work' ? COLORS.work : COLORS.break;
  };

  const getModeBgColor = () => {
    return mode === 'work' ? COLORS.workBg : COLORS.breakBg;
  };

  const getModeText = () => {
    return mode === 'work' ? 'WORK TIME' : 'BREAK TIME';
  };

  const getStatusText = () => {
    switch (status) {
      case 'running':
        return 'Running...';
      case 'paused':
        return 'Paused';
      case 'completed':
        return 'Completed!';
      default:
        return 'Ready to start';
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.modeIndicator, 
          { 
            backgroundColor: getModeBgColor(),
            borderColor: getModeColor(),
            borderWidth: 2,
          }
        ]}
        onPress={onModeSwitch}
        disabled={isRunning}
      >
        <View style={styles.modeContent}>
          <Ionicons 
            name={mode === 'work' ? 'briefcase' : 'cafe'} 
            size={20} 
            color={getModeColor()} 
          />
          <Text style={[styles.modeText, { color: getModeColor() }]}>{getModeText()}</Text>
          <Ionicons 
            name="swap-horizontal" 
            size={18} 
            color={getModeColor()} 
            style={{ opacity: 0.6 }}
          />
        </View>
      </TouchableOpacity>

      <View style={styles.timerContainer}>
        <View style={styles.progressWrapper}>
          <CircularProgress
            size={220}
            strokeWidth={8}
            progress={progress}
            color={getModeColor()}
            backgroundColor={COLORS.blue100}
          />
          
          <View style={styles.timerContent}>
            <Text style={[
              styles.timerText,
              isCompleted && { color: getModeColor() }
            ]}>
              {formatTime(timeLeft)}
            </Text>
            <Text style={[
              styles.statusText,
              isCompleted && { color: getModeColor(), fontWeight: 'bold' }
            ]}>
              {getStatusText()}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.controlsContainer}>
        {isIdle || isPaused ? (
          <TouchableOpacity
            style={[styles.controlButton, styles.startButton]}
            onPress={onStart}
            activeOpacity={0.8}
          >
            <Ionicons name="play" size={24} color={COLORS.white} />
            <Text style={[styles.controlButtonText, styles.startButtonText]}>
              {isIdle ? 'Start' : 'Resume'}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.controlButton, styles.pauseButton]}
            onPress={onPause}
            activeOpacity={0.8}
          >
            <Ionicons name="pause" size={24} color={COLORS.white} />
            <Text style={[styles.controlButtonText, styles.pauseButtonText]}>Pause</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.controlButton, styles.resetButton]}
          onPress={onReset}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh" size={24} color={COLORS.white} />
          <Text style={[styles.controlButtonText, styles.resetButtonText]}>Reset</Text>
        </TouchableOpacity>

        
      </View>

      <View style={styles.sessionInfo}>
        <Text style={styles.sessionText}>
          Session: {Math.floor(totalTime / 60)} minutes
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    padding: SPACING.md,
  },
  modeIndicator: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: 20,
    marginBottom: SPACING.sm,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  modeText: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  progressWrapper: {
    position: 'relative',
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerContent: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: 160,
    height: 160,
    backgroundColor: COLORS.white,
    borderRadius: 80,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 8,
  },
  timerText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: COLORS.gray800,
    letterSpacing: 2,
  },
  statusText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray600,
    marginTop: SPACING.xs,
  },
  controlsContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 10,
    minWidth: 100,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  startButton: {
    backgroundColor: COLORS.success,
    borderWidth: 0,
  },
  pauseButton: {
    backgroundColor: COLORS.warning,
    borderWidth: 0,
  },
  resetButton: {
    backgroundColor: COLORS.primary,
    borderWidth: 0,
  },
  switchButton: {
    backgroundColor: COLORS.blue50,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  controlButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
  startButtonText: {
    color: COLORS.white,
  },
  pauseButtonText: {
    color: COLORS.white,
  },
  resetButtonText: {
    color: COLORS.white,
  },
  switchButtonText: {
    color: COLORS.primary,
  },
  sessionInfo: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sessionText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray600,
    fontWeight: '500',
  },
});