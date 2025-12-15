# Monitoring Project

![forthebadge made with Javascript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
[![NodeJS](https://img.shields.io/badge/Node%20js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://www.python.org/)  
[![Docker](https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)](https://www.python.org/)  
[![Prometheus](https://img.shields.io/badge/Prometheus-000000?style=for-the-badge&logo=prometheus&labelColor=000000)](https://www.python.org/downloads/release/python-360/)
[![Grafana](https://img.shields.io/badge/Grafana-F2F4F9?style=for-the-badge&logo=grafana&logoColor=orange&labelColor=F2F4F9)](https://resumedoctor.streamlit.app/)



## Architecture Diagram 

![Architecture Diagram](https://monitoring-project-assests.sfo3.cdn.digitaloceanspaces.com/monitoring_project_architecture.png) <br>


**Prometheus** It act as an observer to aggregate and collect metrics 
-   Node Exporter - (System Level Metrics) - collects the  system level instruments like CPU utilization, memory use etc.
-   prom client - (Application Level Metrics)-  gives the metrics of our Nodejs app  
-   Prometheus sever, prometheus observer it's own server where it is running

node exporter, prom client collect all the data and gives it to prometheus in proper format, prometheus store time series data.

**Grafana**
 Grafana visualize the data  collected from prometheus and and show us graphs and charts.

## Next Steps Future Improvements 
-   Deploy project on VM/Server and make it live
-   use custom domains for Public project URLs
-   research about metrics which is critical for us
-   adding alertmanager so that we can get notification when the resources uses are above the threshold
-   adding tracing and logs management 


Grafana, prometheus images running on local server

![NodeJS_running on local server ](https://monitoring-project-assests.sfo3.cdn.digitaloceanspaces.com/nodeJS.png) <br>

![Prometheus_running on local server ](https://monitoring-project-assests.sfo3.cdn.digitaloceanspaces.com/prometheus.png) <br>

![grafana_running on local server ](https://monitoring-project-assests.sfo3.cdn.digitaloceanspaces.com/grafana.png) <br>


## All the Images, Media, Content and Code  are  __Copyright Protected__ and need my permission for further use.

