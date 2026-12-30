# Microservices

"Scalability": "Code can be broken into smaller parts that can be developed, tested, deployed, and updated independently."
"Focus": "... developer focuses on solving business problems and business logic."
"Availability": "back-end data must always be available for a wide range of devices... ."
"Simplicity": "provides simplified development of large scale enterprise level application."
"Responsiveness": "... enables distributed applications to scale is response to changing transaction loads... ."
"Reliability": "Ensures no single point of failure by providing replicated server groups that can continue when something breaks. Restores the running application to good condition after failures occur."


They promote big data best practices. Microservices naturally fit within a data pipeline-oriented architecture, which aligns with the way big data should be collected, ingested, processed and delivered. Each step in a data pipeline handles one small task in the form of a microservice.
They are relatively easy to build and maintain. Their single-purpose design means they can be built and maintained by smaller teams. Each team can be cross-functional while also specialise in a subset of the microservices in a solution.
They enable higher-quality code. Modularising an overall solution into discrete components helps application development teams focus on one small part at a time. This simplifies the overall coding and testing process.
They simplify cross-team co-ordination. Unlike traditional service-oriented architectures (SOAs), which typically involve heavyweight inter-process communications protocols, microservices use event-streaming technologies to enable easier integration.
They enable real-time processing. At the core of a microservices architecture is a publish-subscribe framework, enabling data processing in real time to deliver immediate output and insights.
They facilitate rapid growth. Microservices enable code and data reuse the modular architecture, making it easier to deploy more data-driven use cases and solutions for added business value.
They enable more outputs. Data sets often are presented in different ways to different audiences; microservices simplify the way data can be extracted for various end users.
Easier to assess updates in the application life cycle. Advanced analytics environments, including those for machine learning, need ways to assess existing computational models against newly created models. A-B and multivariate testing in a microservices architecture enable users to validate their updated models.
They enable scale. Scalability is about more than the ability to handle more volume. It’s also about the effort involved. Microservices make it easier to identify scaling bottlenecks and then resolve those bottlenecks at a per-microservice level.
Many popular tools are available. A variety of technologies in the big data world, including the open-source community, work well in a microservices architecture. Apache Hadoop, Apache Spark, NoSQL databases and many streaming analytics tools can be used for microservices. We are also proud to partner with Pivotal in this area.

That sound you hear is the development team aggregating ownership of any and all of those dependencies that could (and frequently would) block them from moving forward. It meant that the teams were a small microcosm of the average IT team's various parts (analysis, development, design, testing, data management, deployment, administration, and more). It did mean that now teams either had to be assembled from a variety of disparate skillsets, or else we had to require the complete set of skills in each team member (the so-called "Full Stack Developer"), which meant that hiring these folks became infinitely trickier. It also meant that now the team was responsible for its own production outages, meaning the team itself now has to be given on-call responsibilities (and the commensurate payroll and legal implications that go along with that). But, when all that was navigated, it meant that each team could build their artifact independently of one another, constrained by nothing other than time and the physics of how fast fingers can fly over a keyboard.



=====

Microservices are independently releasable services that are modeled around a busi‐
ness domain. A service encapsulates functionality and makes it accessible to other
services via networks—you construct a more complex system from these building
blocks. One microservice might represent inventory, another order management, and
yet another shipping, but together they might constitute an entire ecommerce system.
Microservices are an architecture choice that is focused on giving you many options
for solving the problems you might face.

API, as shown in Figure 1-1), over whatever protocols are most appropriate. Con‐
sumers, whether they’re other microservices or other sorts of programs, access this
functionality via these networked endpoints. Internal implementation details (such as
the technology the service is written in or the way data is stored) are entirely hidden
from the outside world. This means microservice architectures avoid the use of
shared databases in most circumstances; instead, each microservice encapsulates its
own database where required.

===

Cohesion
One of the most succinct definitions I’ve heard for describing cohesion is this: “the
code that changes together, stays together.”4 For our purposes, this is a pretty good
definition. As we’ve already discussed, we’re optimizing our microservice architec‐
ture around ease of making changes in business functionality—so we want the func‐
tionality grouped in such a way that we can make changes in as few places as possible.

Coupling
When services are loosely coupled, a change to one service should not require a
change to another. The whole point of a microservice is being able to make a change
to one service and deploy it without needing to change any other part of the system.


===

Domain Coupling
Domain coupling describes a situation in which one microservice needs to interact
with another microservice, because the first microservice needs to make use of the
functionality that the other microservice provides

Pass-Through Coupling
“Pass-through coupling”9 describes a situation in which one microservice passes data
to another microservice purely because the data is needed by some other microser‐
vice further downstream.

Common Coupling
Common coupling occurs when two or more microservices make use of a common
set of data. A simple and common example of this form of coupling would be multi‐
ple microservices making use of the same shared database, but it could also manifest
itself in the use of shared memory or a shared filesystem.