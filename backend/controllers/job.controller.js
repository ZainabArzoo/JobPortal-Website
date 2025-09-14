import { Job } from "../models/job.model.js"


export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;
        if (!title || !description || !requirements
            || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "something is missing",
                success: false
            })

        }
        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(","),
            salary: Number(salary),
            location,
            jobType,
            experience: experience,
            position,
            company: companyId,
            created_by: userId
        });
        return res.status(201).json({
            message: "New Job Created Successfully",
            job,
            success: true
        })


    } catch (error) {
        console.log(error);


    }
}



export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ]
        }

        const jobs = await Job.find(query)
            .populate({
                path: "company"
            }).sort({ createdAt: -1 });

        if (!jobs) {
            return res.status(400).json({
                message: "Jobs not found",
                success: false
            })

        }
        return res.status(200).json({
            jobs,
            success: true
        })

    } catch (error) {
        console.log(error);


    }
}

export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const jobs = await Job.findById(jobId).populate({
            path: "application"
        });
        if (!jobs) {
            return res(404).json({
                message: "Jobs not found",
                success: false
            })

        }
        return res.status(200).json({
            jobs,
            success: true
        })

    } catch (error) {
        console.log(error);

    }

}


export const GetJobsByAdmin = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path: 'company',
            createdAt: -1
        })
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found",
                success: false
            })

        }

        return res.status(200).json({
            jobs,
            success: true
        })


    } catch (error) {
        console.log(error);


    }
}

// new


export const updateJob = async (req, res) => {
    try {
      
        const {
            title,
            description,
            requirements,
            salary,
            location,
            experience,
            jobType,
            position,
        } = req.body;

        // ✅ build update object
        const updateData = {
            title,
            description,
            requirements,
            salary,
            location,
            experience,
            jobType,
            position,
        };

        // ✅ find job and update
        const job = await Job.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true,
        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
                success: false,
            });
        }

        return res.status(200).json({
            message: "Job information updated",
            job,
            success: true,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};


export const deleteJob = async (req, res) => {
  try {
    const jobId = req.params.id;

    const job = await Job.findByIdAndDelete(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

