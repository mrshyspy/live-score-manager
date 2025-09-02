const fs = require("fs");
const yaml = require("js-yaml");
const { createMatchTopic } = require("./kafkaTopicManager");
const { registerMatchInstance } = require("./redisRegistry"); // optional

// let k8s, kc, k8sApps, k8sCore, k8sNetworking;

// async function initK8s() {
//   if (!k8s) {
//     k8s = await import("@kubernetes/client-node");
//     kc = new k8s.KubeConfig();
//     kc.loadFromDefault();
//     k8sApps = kc.makeApiClient(k8s.AppsV1Api);
//     k8sCore = kc.makeApiClient(k8s.CoreV1Api);
//     k8sNetworking = kc.makeApiClient(k8s.NetworkingV1Api);
//   }
// }

// function renderTemplate(template, matchId) {
//   return template.replace(/{{MATCH_ID}}/g, matchId);
// }

async function launchMatch(matchId) {
  // await initK8s();
  // const namespace = "default"; // ✅ Ensure this is here

  await createMatchTopic(matchId);

  // Load and render YAML templates
  console.log(`Launching match with ID: ${matchId}`);
  // const deploymentYaml = renderTemplate(
  //   fs.readFileSync("k8s/base/match-deployment.yaml", "utf8"),
  //   matchId
  // );
  // const serviceYaml = renderTemplate(
  //   fs.readFileSync("k8s/base/match-service.yaml", "utf8"),
  //   matchId
  // );
  // const ingressYaml = renderTemplate(
  //   fs.readFileSync("k8s/base/match-ingress.yaml", "utf8"),
  //   matchId
  // );
  // console.log("Deployment YAML:", deploymentYaml);
  // console.log("Service YAML:", serviceYaml);
  // console.log("Ingress YAML:", ingressYaml);
  // const deployment = yaml.load(deploymentYaml);
  // const service = yaml.load(serviceYaml);
  // const ingress = yaml.load(ingressYaml);

  // // Ensure namespace is set in metadata for each resource
  // deployment.metadata = deployment.metadata || {};
  // deployment.metadata.namespace = namespace;
  // service.metadata = service.metadata || {};
  // service.metadata.namespace = namespace;
  // ingress.metadata = ingress.metadata || {};
  // ingress.metadata.namespace = namespace;

  const url = `http://match-${matchId}.yourdomain.com`;
  await registerMatchInstance(matchId, url);

  return { matchId, url };
}

module.exports = { launchMatch };
