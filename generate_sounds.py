import numpy as np
from scipy.io.wavfile import write

# Parameters
sample_rate = 44100
duration_incorrect = 0.3

# --- Correct Answer Sound (Pleasant Chime: C5 -> G5) ---
note1_freq = 523.25  # C5
note2_freq = 783.99  # G5
t1 = np.linspace(0., 0.1, int(sample_rate * 0.1), endpoint=False)
t2 = np.linspace(0., 0.15, int(sample_rate * 0.15), endpoint=False)

wave1 = 0.5 * np.sin(2. * np.pi * note1_freq * t1)
wave2 = 0.5 * np.sin(2. * np.pi * note2_freq * t2)

# Add a fade out to each note
fade_len1 = int(0.05 * sample_rate)
wave1[-fade_len1:] *= np.linspace(1, 0, fade_len1)
fade_len2 = int(0.05 * sample_rate)
wave2[-fade_len2:] *= np.linspace(1, 0, fade_len2)

# Concatenate notes
wave_correct = np.concatenate((wave1, wave2))
wave_correct_normalized = np.int16(wave_correct * 32767)
write('correct.wav', sample_rate, wave_correct_normalized)


# --- Incorrect Answer Sound (Dissonant Buzz) ---
freq1 = 220.0  # A3
freq2 = 233.08 # A#3 (dissonant)
t_incorrect = np.linspace(0., duration_incorrect, int(sample_rate * duration_incorrect), endpoint=False)

# Mix two close, dissonant frequencies
wave_incorrect1 = 0.5 * np.sin(2. * np.pi * freq1 * t_incorrect)
wave_incorrect2 = 0.5 * np.sin(2. * np.pi * freq2 * t_incorrect)
wave_incorrect = (wave_incorrect1 + wave_incorrect2) / 2

# Apply a harsh fade out
fade_len_incorrect = int(0.1 * sample_rate)
wave_incorrect[-fade_len_incorrect:] *= np.linspace(1, 0, fade_len_incorrect)

wave_incorrect_normalized = np.int16(wave_incorrect * 32767)
write('incorrect.wav', sample_rate, wave_incorrect_normalized)

print("Generated more intuitive correct.wav and incorrect.wav")