import nails from "nails-boilerplate";
import User from '../models/User.js';
import Tool from '../models/Tool.js';
import Rental from '../models/Rental.js';

export default class ApiController extends nails.Controller {
  /**
   * You can define a local routing table directly in the controller.
   * Local routes take precidence over global routes. All local routes
   * are prefixed with the controller name unless they start with '/'.
   * For example, in HomeController the following route:
   * 
   *   ["get", "data", {action: 'getData', json: true}],
   * 
   * will accept GET requests to /home/data and respond with the json
   * object returned by the getData function. If the route is changed to:
   * 
   *   ["get", "/data", {action: 'getData', json: true}],
   * 
   * it will accept GET requests to /data instead. All local routes are
   * implicitly routed to their respective parent controllers.
   */
  json = true;
  routes = [
    ["get", "./listtools"],
    ["post", "./renttool"],
    ["get", "./mytools"],
    ["post", "./auth/google"],
    ["delete", './deletetool'],
    ["post", './addtool'],
    ["patch", './updatetoolstatus'],
  ];

  async google(params, request, response) {
    const user = await getCurrentUser();
    if (!user) return await User.create({email: "test@gmail.com", name: "Test User"});
  }

  async listtools(params, request, response) {
    return await Tool.findAll();
  }

  async mytools(params, request, response) {
    return await (await getCurrentUser()).getTools();
  }

  async deletetool(params, request, response) {
    await (await getCurrentUser()).removeTool(params.toolId);
    return {id: params.toolId}
  }

  async addtool(params, request, response) {
    const user = await getCurrentUser();
    const {name, category, description, pricePerDay, image} = request.body;
    const locationLat = request.body.location.lat;
    const address = request.body.location.address;
    const locationLng = request.body.location.lng
    return await user.createTool({
      name, category, description, pricePerDay, image, locationLat, locationLng, address});
  }

  async updatetoolstatus(params, request, response) {
    const tools =  await (await getCurrentUser()).getTools({where: {id: params.toolId}});
    if (tools[0]) return await tools[0].update(request.body);
  }

  async renttool(params, request, response) {
    const user = await getCurrentUser();
    const tool = await Tool.findByPk(params.toolId);
    return await user.createRental({ToolId: tool.id});
  }

  index(params, request, response) {
    return {
      title: "My first Nails Service",
      welcome_message: "Welcome to Nails"
    };
  }

  getData(params, request, response) {
    return {testData: Math.floor(Math.random() * 10000000)}
  }
};

async function getCurrentUser() {
  return await User.findByPk(1);
}
