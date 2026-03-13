# **App Name**: VibraMonitor

## Core Features:

- Real-time Vibration Monitor: Displays live Z-axis RMS vibration data with 1-second resolution on a dynamic chart, simulating real-world sensor input.
- Data Simulation Toggle: A UI switch to seamlessly alternate between 'regular' and 'abnormal' simulated vibration data, where abnormal data includes periodic spikes.
- Live Chart Visualization: Provides a continuous, scrolling line chart for visualizing real-time vibration readings.
- Data Collection Trigger: A dedicated button to initiate the collection of the most recent 50 vibration data points.
- Collected Data Table & Chart: Presents the last 50 collected data points in a clear, sortable table and a corresponding static line chart for easy visualization.
- Persistent Data Storage: Stores the 50 collected data points locally (e.g., using browser storage) to facilitate subsequent statistical analysis, accessible even after refresh.
- AI Anomaly Insights Tool: Analyzes the 50 collected data points and uses generative AI to provide textual insights into potential anomalies or trends observed in the dataset, summarizing key observations.

## Style Guidelines:

- A dark color scheme is chosen to convey a sense of a professional monitoring interface. The background is a very dark, subtly bluish-gray (#171B1E), providing a high contrast for data visualization. This color provides a solid foundation, evoking digital interfaces for industrial monitoring without being overly stark.
- The primary color is a vibrant yet grounded blue (#448CFF). This color signifies reliability and digital clarity, serving to highlight active controls and important readouts against the dark background.
- The accent color is a bright, clear cyan (#84E3FF). This analogous color provides a striking highlight for data spikes, warnings, or interactive elements, ensuring visual distinction from the primary blue while maintaining a cohesive, tech-forward aesthetic.
- Both headlines and body text will use 'Inter', a modern, grotesque-style sans-serif font known for its objectivity and high readability across various sizes. This choice emphasizes clarity and a neutral, technical presentation, perfectly suited for displaying data and controls.
- Utilize clean, minimal, and line-based icons for all UI elements. This approach maintains a modern and uncluttered aesthetic, ensuring quick comprehension of controls and data visualizations without visual distraction.
- The layout will follow a dashboard-style structure, featuring distinct and clearly organized sections for live data display, control toggles, and collected data visualizations (table and chart). Key performance indicators and charts will be prominently displayed for immediate insight.
- Subtle, fluid animations will be used for real-time chart updates and transitions between data display modes (e.g., regular vs. abnormal). These animations will be designed to enhance user understanding of data changes without causing distractions, emphasizing responsiveness and dynamism.