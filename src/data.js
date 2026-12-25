export const EMAIL='yasirhussain1357@gmail.com';
export const JOBS=[
{v:4,when:'Jan 2026 – Jun 2026',co:'PayPal',role:'Platform Engineer / DevOps Engineer',place:'San Jose, CA',items:[
'Orchestrated zero-downtime canary deployments across 20+ microservices in 3 AWS regions, serving millions of users.',
'Ended configuration drift with GitOps-style Helm repositories for 20+ services, separating infrastructure from application code.',
'Led a fleet-wide JDK 21 migration across 20 Java microservices by modernizing Harness pipelines with application teams.',
'Audited and fixed GitHub App permissions across 25+ repositories after a platform migration, restoring automated CI/CD.',
'Resolved cascading CI failures across 10+ microservices through a full observability audit.',
'Provisioned 3 partner staging environments end to end through ServiceNow, unblocking partner QE testing.']},
{v:3,when:'Mar 2019 – Jan 2026',co:'Tech Mahindra Americas',role:'DevOps Engineer',place:'San Jose, CA',items:[
'Designed and built Kubernetes clusters on AWS EKS hosting 50+ microservices.',
'Automated provisioning with Terraform across 10+ environments (VPC, EC2, RDS, S3, IAM), cutting manual time by 70%.',
'Built reusable Terraform modules that cut IaC development time for new services by 40%.',
'Enforced least-privilege IAM through custom roles and policies for 20+ developers.',
'Ran Jenkins and GitLab CI pipelines for 15+ services, reducing deployment errors by about 25%.',
'Implemented Prometheus and Grafana with 50+ critical metrics and alerting, reducing MTTR by 30%.',
'Used pre-hardened AMIs and user-data scripts for 90% fewer post-provisioning configuration tasks.',
'Built hardened Linux images with Packer, cutting instance setup time by about 60%.',
'Reduced average Docker image size by about 40% (1.2 GB to about 750 MB).']},
{v:2,when:'Jul 2018 – Jan 2019',co:'Meta (Facebook)',role:'Linux System Administrator',place:'Menlo Park, CA',items:[
'Enforced key-based SSH, host firewalls and scheduled security audits across the Linux fleet.',
'Automated log rotation, cleanup and monitoring in Python and Bash, saving about 5 hours a week.',
'Provisioned servers with Ansible, cutting setup from days to hours.',
'Took part in on-call rotation and incident response.',
'Containerized legacy monoliths with Docker to speed up cloud migration.']},
{v:1,when:'Dec 2017 – Jul 2018',co:'Google',role:'QA / Security Analyst',place:'Mountain View, CA',items:[
'Led security reviews of applications against policy to protect a global user base from malware.',
'Wrote Python and Bash automation that raised team capacity for complex investigations by 60%.',
'Worked with engineering and product to escalate and resolve critical security incidents.',
'Presented data-driven process improvements to stakeholders.']}];
export const SKILLS={'Cloud':['AWS','EC2','EKS','ECS','S3','RDS','VPC','IAM','CloudWatch','Route53','Auto Scaling','SNS/SQS','GCP'],'Infrastructure as code':['Terraform','Ansible','Packer','CloudFormation'],'Containers':['Docker','Kubernetes','Helm','ArgoCD'],'CI/CD':['Harness','Jenkins','GitLab CI/CD','GitHub Actions'],'Observability':['Prometheus','Grafana','OpenTelemetry','Fluent Bit'],'Security':['Least-privilege access','SSH hardening','iptables / firewalld','Secrets management'],'Scripting':['Python','Bash'],'Networking':['TCP/IP','DNS','Subnetting','Load balancing','Security groups']};
export const CERTS=[['AWS Certified Solutions Architect, Associate','Amazon Web Services'],['AWS Certified Cloud Practitioner','Amazon Web Services'],['Red Hat Certified System Administrator','Red Hat'],['Red Hat Certified Engineer','Red Hat'],['Google IT Automation with Python','Coursera'],['CCNA','Cisco NetAcad'],['MS in Computer Science','University of Karachi']];
export const copy=async(e,set)=>{try{await navigator.clipboard.writeText(EMAIL);set('Email copied')}catch{getSelection().selectAllChildren(document.getElementById('mail'));set('Selected, press copy')}};
